// Lecteur vidéo des leçons : la vidéo à côté du texte, avec nos propres commandes.
// Les vidéos sont hébergées sur YouTube, mais l'élève ne voit ni le titre ni la chaîne :
// une couverture FOCUS est affichée avant la lecture, à la pause et à la fin (là où YouTube
// montrerait ses suggestions), et un calque capte la souris pour que la barre de YouTube n'apparaisse pas.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Maximize, Minimize, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from 'lucide-react'

/** Lien collé par l'école dans l'administration, avec le nom du créateur si la vidéo n'est pas à elle. */
export interface MediaEntry { url: string; credit: string }

export interface LessonVideo {
  key: string            // identifiant de l'emplacement (::media) ou de la vidéo (::oeuvre)
  youtube: string
  title: string
  credit: string         // ligne de crédit affichée sous le lecteur ('' = vidéo de l'école)
}

/** Identifiant YouTube d'un lien (watch, youtu.be, shorts, embed, live), ou null. */
export function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\.|^m\./, '')
    if (host === 'youtu.be') { const id = parsed.pathname.slice(1, 12); return /^[\w-]{11}$/.test(id) ? id : null }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const id = parsed.searchParams.get('v') ?? parsed.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/)?.[1]
      if (id && /^[\w-]{11}$/.test(id)) return id
    }
  } catch { /* lien invalide */ }
  return null
}

const attribute = (attributes: string, name: string) => attributes.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? ''

/** Vidéos YouTube d'une leçon, dans l'ordre du texte : œuvres analysées et emplacements remplis par l'école. */
export function lessonVideos(markdown: string, media: Record<string, MediaEntry>): LessonVideo[] {
  const videos: LessonVideo[] = []
  for (const [, kind, attributes] of markdown.matchAll(/::(oeuvre|media)\{([^}]*)\}/g)) {
    if (kind === 'oeuvre') {
      const id = attribute(attributes, 'youtube')
      if (!/^[\w-]{11}$/.test(id) || videos.some((video) => video.key === id)) continue
      const auteur = attribute(attributes, 'auteur'), annee = attribute(attributes, 'annee')
      videos.push({ key: id, youtube: id, title: attribute(attributes, 'titre') || 'Vidéo', credit: [auteur, annee].filter(Boolean).join(' · ') })
    } else {
      const slot = attribute(attributes, 'id')
      const entry = media[slot]
      const id = entry ? youtubeId(entry.url) : null
      if (!id || videos.some((video) => video.key === slot)) continue
      videos.push({ key: slot, youtube: id, title: attribute(attributes, 'legende') || 'Vidéo', credit: entry!.credit })
    }
  }
  return videos
}

/* ------------------------------------------------------------------ Contexte : le texte pilote le lecteur */

interface VideoState { videos: LessonVideo[]; current: number; select: (key: string) => void }
const VideoContext = createContext<VideoState | null>(null)
export const useLessonVideo = () => useContext(VideoContext)

export function LessonVideoProvider({ videos, children }: { videos: LessonVideo[]; children: ReactNode }) {
  const [current, setCurrent] = useState(0)
  const [request, setRequest] = useState(0)
  const select = useCallback((key: string) => {
    const index = videos.findIndex((video) => video.key === key)
    if (index < 0) return
    setCurrent(index)
    setRequest((value) => value + 1)
    // Sur téléphone, le lecteur est au-dessus du texte : on y remonte.
    document.getElementById('lecon-video')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [videos])
  const value = useMemo(() => ({ videos, current: Math.min(current, Math.max(videos.length - 1, 0)), select, request }), [videos, current, select, request])
  return <VideoContext.Provider value={value}>{children}</VideoContext.Provider>
}

/** Dans le texte : bouton qui lance la vidéo correspondante dans le lecteur. */
export function VideoChip({ videoKey }: { videoKey: string }) {
  const state = useLessonVideo()
  if (!state) return null
  const index = state.videos.findIndex((video) => video.key === videoKey)
  if (index < 0) return null
  const video = state.videos[index]
  const active = index === state.current
  return <button type="button" onClick={() => state.select(videoKey)}
    className={`not-prose my-5 flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${active ? 'border-accent bg-accent/10' : 'border-line bg-raised hover:border-accent'}`}>
    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${active ? 'bg-accent text-black' : 'bg-white/10 text-ink'}`}><Play size={16} className="translate-x-px" /></span>
    <span className="min-w-0 flex-1">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">Vidéo {index + 1}{active ? ' · dans le lecteur' : ''}</span>
      <span className="block text-[14px] font-semibold leading-snug text-ink">{video.title}</span>
    </span>
  </button>
}

/* ------------------------------------------------------------------ API YouTube (chargée une seule fois) */

interface YTPlayer {
  playVideo(): void; pauseVideo(): void; seekTo(seconds: number, allowSeekAhead: boolean): void
  loadVideoById(id: string): void; getCurrentTime(): number; getDuration(): number
  mute(): void; unMute(): void; isMuted(): boolean; setPlaybackRate(rate: number): void; destroy(): void
}
interface YTNamespace { Player: new (element: HTMLElement, options: Record<string, unknown>) => YTPlayer }
declare global { interface Window { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void } }

let apiReady: Promise<YTNamespace> | null = null
function loadYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  apiReady ??= new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => { previous?.(); resolve(window.YT!) }
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.onerror = () => { apiReady = null; reject(new Error('YouTube indisponible')) }
    document.head.append(script)
  })
  return apiReady
}

const STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3 } as const
const RATES = [1, 1.25, 1.5, 2, 0.75]
const clock = (seconds: number) => {
  const total = Math.max(0, Math.floor(seconds))
  const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`
}

/* ------------------------------------------------------------------ Le lecteur */

function Player({ video, index, total, autoplay }: { video: LessonVideo; index: number; total: number; autoplay: number }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const loadedRef = useRef('')
  const [started, setStarted] = useState(false)
  const [status, setStatus] = useState<number>(-1)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [muted, setMuted] = useState(false)
  const [rate, setRate] = useState(1)
  const [fullscreen, setFullscreen] = useState(false)
  const [failed, setFailed] = useState(false)

  const start = useCallback(() => {
    setStarted(true)
    const player = playerRef.current
    if (player) {
      if (loadedRef.current !== video.youtube) { loadedRef.current = video.youtube; player.loadVideoById(video.youtube) } else player.playVideo()
      return
    }
    loadYouTube().then((YT) => {
      if (!frameRef.current || playerRef.current) return
      const target = document.createElement('div')
      frameRef.current.replaceChildren(target)
      loadedRef.current = video.youtube
      playerRef.current = new YT.Player(target, {
        host: 'https://www.youtube-nocookie.com',
        videoId: video.youtube,
        width: '100%', height: '100%',
        playerVars: { autoplay: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, playsinline: 1, cc_load_policy: 0, modestbranding: 1 },
        events: {
          onReady: (event: { target: YTPlayer }) => { event.target.playVideo(); setDuration(event.target.getDuration()) },
          onStateChange: (event: { data: number; target: YTPlayer }) => { setStatus(event.data); if (event.data === STATE.PLAYING) setDuration(event.target.getDuration()) },
          onError: () => setFailed(true),
        },
      })
    }).catch(() => setFailed(true))
  }, [video.youtube])

  // Une autre vidéo choisie dans la liste ou dans le texte : on la charge et on la lance.
  // (comparaison avec la dernière demande traitée : sans effet au premier affichage, même si l'effet est rejoué)
  const handled = useRef({ youtube: video.youtube, autoplay })
  useEffect(() => {
    if (handled.current.youtube === video.youtube && handled.current.autoplay === autoplay) return
    handled.current = { youtube: video.youtube, autoplay }
    setTime(0); setDuration(0); setFailed(false)
    start()
  }, [video.youtube, autoplay, start])

  // Avancement de la lecture.
  useEffect(() => {
    if (status !== STATE.PLAYING) return
    const timer = window.setInterval(() => { const player = playerRef.current; if (player) setTime(player.getCurrentTime()) }, 250)
    return () => window.clearInterval(timer)
  }, [status])

  useEffect(() => () => { playerRef.current?.destroy(); playerRef.current = null }, [])
  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === boxRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const playing = status === STATE.PLAYING || status === STATE.BUFFERING
  const toggle = () => { const player = playerRef.current; if (!started || !player) return start(); if (playing) player.pauseVideo(); else player.playVideo() }
  const seek = (seconds: number) => { const player = playerRef.current; if (!player) return; const target = Math.min(Math.max(seconds, 0), duration || seconds); player.seekTo(target, true); setTime(target) }
  const toggleMute = () => { const player = playerRef.current; if (!player) return; if (player.isMuted()) { player.unMute(); setMuted(false) } else { player.mute(); setMuted(true) } }
  const cycleRate = () => { const next = RATES[(RATES.indexOf(rate) + 1) % RATES.length]; playerRef.current?.setPlaybackRate(next); setRate(next) }
  const toggleFullscreen = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void boxRef.current?.requestFullscreen?.() }
  const onKey = (event: React.KeyboardEvent) => {
    if (event.target !== boxRef.current) return
    if (event.key === ' ' || event.key === 'k') { event.preventDefault(); toggle() }
    else if (event.key === 'ArrowRight') { event.preventDefault(); seek(time + 5) }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); seek(time - 5) }
    else if (event.key === 'm') toggleMute()
    else if (event.key === 'f') toggleFullscreen()
  }

  // Couverture : avant la lecture, à la pause et à la fin (cache les suggestions de YouTube).
  const cover = !started || status === STATE.PAUSED || status === STATE.ENDED || failed
  const thumb = `https://i.ytimg.com/vi/${video.youtube}/hqdefault.jpg`
  const canFullscreen = typeof document !== 'undefined' && document.fullscreenEnabled

  return <div ref={boxRef} tabIndex={0} onKeyDown={onKey} aria-label={`Lecteur vidéo : ${video.title}`}
    className={`group relative overflow-hidden bg-black outline-none focus-visible:ring-2 focus-visible:ring-accent ${fullscreen ? 'h-full w-full' : 'aspect-video rounded-2xl border border-line'}`}>
    <div ref={frameRef} className="absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full" />
    {/* Calque qui capte la souris : la barre et le titre de YouTube ne s'affichent pas. */}
    <button type="button" onClick={toggle} onDoubleClick={canFullscreen ? toggleFullscreen : undefined} aria-label={playing ? 'Pause' : 'Lecture'} className="absolute inset-0 cursor-pointer" />

    {cover && <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <img src={thumb} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60" />
      <button type="button" onClick={toggle} className={`relative grid justify-items-center gap-2 px-6 text-center sm:gap-3 ${started && !failed ? 'pb-14' : ''}`}>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-black shadow-lg transition-transform hover:scale-105 sm:h-16 sm:w-16">
          {status === STATE.ENDED ? <RotateCcw size={26} /> : <Play size={28} className="translate-x-0.5" />}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{failed ? 'Vidéo indisponible pour le moment' : status === STATE.ENDED ? 'Revoir' : `Vidéo ${index + 1}${total > 1 ? ` sur ${total}` : ''}`}</span>
        <span className="line-clamp-2 max-w-md text-[14px] font-semibold leading-snug text-white sm:text-[16px]">{video.title}</span>
      </button>
    </div>}

    {started && !failed && <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2 pt-8 transition-opacity ${playing ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100' : 'opacity-100'}`}>
      <input type="range" min={0} max={Math.max(duration, 1)} step={0.1} value={Math.min(time, duration || 0)} onChange={(event) => seek(Number(event.target.value))}
        aria-label="Position dans la vidéo" className="block h-1 w-full cursor-pointer accent-[var(--color-accent)]" />
      <div className="mt-1.5 flex items-center gap-1 text-white">
        <button type="button" onClick={toggle} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10" aria-label={playing ? 'Pause' : 'Lecture'}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
        <button type="button" onClick={() => seek(time - 10)} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10" aria-label="Reculer de 10 secondes" title="−10 s"><RotateCcw size={16} /></button>
        <button type="button" onClick={() => seek(time + 10)} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10" aria-label="Avancer de 10 secondes" title="+10 s"><RotateCw size={16} /></button>
        <span className="ml-1 font-mono text-[12px] tabular-nums text-white/85">{clock(time)} / {clock(duration)}</span>
        <span className="flex-1" />
        <button type="button" onClick={cycleRate} className="h-9 rounded-lg px-2 font-mono text-[12px] hover:bg-white/10" aria-label="Vitesse de lecture" title="Vitesse de lecture">{String(rate).replace('.', ',')}×</button>
        <button type="button" onClick={toggleMute} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10" aria-label={muted ? 'Remettre le son' : 'Couper le son'}>{muted ? <VolumeX size={17} /> : <Volume2 size={17} />}</button>
        {canFullscreen && <button type="button" onClick={toggleFullscreen} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10" aria-label={fullscreen ? 'Quitter le plein écran' : 'Plein écran'}>{fullscreen ? <Minimize size={17} /> : <Maximize size={17} />}</button>}
      </div>
    </div>}
  </div>
}

/** Colonne vidéo de la leçon : le lecteur, le crédit et la liste des vidéos. */
export function LessonVideoPanel() {
  const state = useLessonVideo() as (VideoState & { request: number }) | null
  if (!state || !state.videos.length) return null
  const { videos, current, select, request } = state
  const video = videos[current]
  return <div id="lecon-video" className="grid scroll-mt-24 gap-3">
    <Player key="lecteur" video={video} index={current} total={videos.length} autoplay={request} />
    {video.credit && <p className="text-[12px] leading-snug text-mute">Vidéo : {video.credit}</p>}
    {videos.length > 1 && <ol className="grid gap-1 rounded-2xl border border-line bg-panel p-2" aria-label="Vidéos de la leçon">
      {videos.map((item, index) => <li key={item.key}>
        <button type="button" onClick={() => select(item.key)}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[13px] ${index === current ? 'bg-raised text-ink' : 'text-soft hover:bg-raised/60'}`}>
          <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-[11px] ${index === current ? 'bg-accent text-black' : 'bg-white/10'}`}>{index + 1}</span>
          <span className="min-w-0 flex-1 leading-snug">{item.title}</span>
        </button>
      </li>)}
    </ol>}
  </div>
}
