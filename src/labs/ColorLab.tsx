import { useDeferredValue, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, Circle, Download, RotateCcw, Upload } from 'lucide-react'
import { Segmented, Slider, Toggle, num } from '../studio/ui/controls'
import { addCast, applyGrade, HSL_BANDS, neutralGrade, toLogFootage, type Grade, type HslBand, type Pixels, type Wheel } from './color'
import { CHALLENGES, LOOKS, type Challenge, type SourceMode } from './challenges'
import { PORTRAITS, portraitUrl } from './portraits'
import { drawScope, type ScopeKind } from './scopes'

type Panel = 'primaire' | 'secondaire' | 'looks' | 'defis'

const IMAGES = [
  ...PORTRAITS.slice(0, 7).map((item) => ({ id: item.id, label: item.label, url: portraitUrl(item.id) })),
  { id: 'lifestyle', label: 'Lifestyle (studio 3D)', url: '/assets/site/lifestyle.jpg' },
  { id: 'food', label: 'Food (studio 3D)', url: '/assets/site/food.jpg' },
  { id: 'interview', label: 'Interview (studio 3D)', url: '/assets/site/interview.jpg' },
]

const PREVIEW = 900
async function loadPixels(url: string): Promise<Pixels> {
  const image = new Image()
  image.decoding = 'async'
  image.src = url
  await image.decode()
  const scale = Math.min(1, PREVIEW / Math.max(image.naturalWidth, image.naturalHeight))
  const width = Math.round(image.naturalWidth * scale)
  const height = Math.round(image.naturalHeight * scale)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.drawImage(image, 0, 0, width, height)
  const { data } = context.getImageData(0, 0, width, height)
  const out = new Float32Array(width * height * 3)
  for (let i = 0, p = 0; i < out.length; i += 3, p += 4) { out[i] = data[p] / 255; out[i + 1] = data[p + 1] / 255; out[i + 2] = data[p + 2] / 255 }
  return { width, height, data: out }
}

/** Image réduite de moitié (pour l'aperçu pendant un réglage). */
function halve(pixels: Pixels): Pixels {
  const width = Math.max(1, Math.floor(pixels.width / 2))
  const height = Math.max(1, Math.floor(pixels.height / 2))
  const data = new Float32Array(width * height * 3)
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const j = (y * 2 * pixels.width + x * 2) * 3
    const i = (y * width + x) * 3
    data[i] = pixels.data[j]; data[i + 1] = pixels.data[j + 1]; data[i + 2] = pixels.data[j + 2]
  }
  return { width, height, data }
}

function paint(canvas: HTMLCanvasElement, pixels: Pixels) {
  canvas.width = pixels.width
  canvas.height = pixels.height
  const context = canvas.getContext('2d')!
  const image = context.createImageData(pixels.width, pixels.height)
  for (let i = 0, p = 0; i < pixels.data.length; i += 3, p += 4) {
    image.data[p] = pixels.data[i] * 255 + 0.5
    image.data[p + 1] = pixels.data[i + 1] * 255 + 0.5
    image.data[p + 2] = pixels.data[i + 2] * 255 + 0.5
    image.data[p + 3] = 255
  }
  context.putImageData(image, 0, 0)
}

/* ------------------------------------------------------------------ Roue de couleur */

function ColorWheel({ label, value, onChange }: { label: string; value: Wheel; onChange: (value: Wheel) => void }) {
  const size = 104
  const pad = useRef<HTMLDivElement>(null)
  const update = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = pad.current!.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width * 2 - 1
    const y = -((event.clientY - rect.top) / rect.height * 2 - 1)
    const distance = Math.min(1, Math.hypot(x, y))
    onChange({ ...value, hue: (Math.atan2(y, x) * 180) / Math.PI, amount: distance * 0.35 })
  }
  const radius = (value.amount / 0.35) * (size / 2 - 8)
  const angle = (value.hue * Math.PI) / 180
  return <div className="grid justify-items-center gap-2">
    <div className="text-[12px] font-semibold text-soft">{label}</div>
    <div ref={pad} role="slider" aria-label={`Roue ${label}`} aria-valuenow={Math.round(value.hue)} tabIndex={0}
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); update(event) }}
      onPointerMove={(event) => { if (event.buttons) update(event) }}
      onDoubleClick={() => onChange({ ...value, hue: 0, amount: 0 })}
      className="relative touch-none rounded-full border border-line" style={{ width: size, height: size, background: 'radial-gradient(circle at 50% 50%, #1a1b1d 0%, transparent 62%), conic-gradient(from 90deg, #ff5a5a, #ff5aff, #5a7bff, #5affff, #5aff7b, #ffff5a, #ff5a5a)', opacity: 0.9 }}>
      <span className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black/60" style={{ left: size / 2 + Math.cos(angle) * radius, top: size / 2 - Math.sin(angle) * radius }} />
    </div>
    <input type="range" min={-0.5} max={0.5} step={0.005} value={value.luma} onChange={(event) => onChange({ ...value, luma: Number(event.target.value) })} aria-label={`Luminosité ${label}`} className="range w-full" style={{ '--fill': `${(value.luma + 0.5) * 100}%` } as React.CSSProperties} />
    <div className="font-mono text-[11px] text-mute">{value.luma > 0 ? '+' : ''}{num(value.luma, 2)}</div>
  </div>
}

/* ------------------------------------------------------------------ Page */

export function ColorLab() {
  const [params] = useSearchParams()
  const [image, setImage] = useState(() => IMAGES.some((item) => item.id === params.get('image')) ? params.get('image')! : IMAGES[0].id)
  const [uploaded, setUploaded] = useState<string | null>(null)
  const [mode, setMode] = useState<SourceMode>('normal')
  const [panel, setPanel] = useState<Panel>(() => (['primaire', 'secondaire', 'looks', 'defis'].includes(params.get('panneau') ?? '') ? params.get('panneau') as Panel : 'primaire'))
  const [scope, setScope] = useState<ScopeKind>('waveform')
  const [band, setBand] = useState<HslBand>('orange')
  const [grade, setGrade] = useState<Grade>(neutralGrade)
  const [before, setBefore] = useState(false)
  const [original, setOriginal] = useState<Pixels | null>(null)
  const [challenge, setChallenge] = useState<Challenge | null>(() => CHALLENGES.find((item) => item.id === params.get('defi')) ?? null)
  const view = useRef<HTMLCanvasElement>(null)
  const scopeCanvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (challenge) { setMode(challenge.mode); setImage(challenge.image); setUploaded(null); setPanel('defis') }
  }, [challenge])

  useEffect(() => {
    let alive = true
    const url = uploaded ?? IMAGES.find((item) => item.id === image)!.url
    loadPixels(url).then((pixels) => { if (alive) setOriginal(pixels) }).catch(() => undefined)
    return () => { alive = false }
  }, [image, uploaded])

  // Image source selon le mode : normale, tournée en Log, ou avec une dominante.
  const source = useMemo(() => {
    if (!original) return null
    if (mode === 'log') return toLogFootage(original)
    if (mode === 'dominante') return addCast(original, [0.78, 0.96, 1.28])
    return original
  }, [original, mode])
  const activeGrade = useMemo(() => (mode === 'log' ? grade : { ...grade, lut: false }), [grade, mode])
  // Pendant un glissement, on calcule sur une image réduite ; dès que le réglage se stabilise,
  // la pleine définition prend le relais. L'interface reste fluide même sur un PC modeste.
  const deferredGrade = useDeferredValue(activeGrade)
  const pending = deferredGrade !== activeGrade
  const small = useMemo(() => (source ? halve(source) : null), [source])
  const graded = useMemo(() => {
    const input = pending ? small : source
    return input ? applyGrade(input, deferredGrade) : null
  }, [source, small, pending, deferredGrade])

  useEffect(() => { if (view.current && graded && source) paint(view.current, before ? source : graded) }, [graded, source, before])
  useEffect(() => { if (scopeCanvas.current && graded && source) drawScope(scopeCanvas.current, before ? source : graded, scope) }, [graded, source, scope, before])

  const patch = (changes: Partial<Grade>) => setGrade((current) => ({ ...current, ...changes }))
  const result = challenge && graded && original ? challenge.measure(graded, original, deferredGrade) : null

  const exportImage = () => {
    if (!graded) return
    const canvas = document.createElement('canvas')
    paint(canvas, graded)
    canvas.toBlob((blob) => {
      if (!blob) return
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `etalonnage-${uploaded ? 'photo' : image}.png`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 2000)
    }, 'image/png')
  }

  return <div className="mx-auto max-w-7xl px-5 py-8">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5fb3d9]">Labo</div>
        <h1 className="text-[30px] font-semibold tracking-tight text-ink">Étalonnage & scopes</h1>
      </div>
      <div className="flex gap-2">
        <label className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-ink">
          <Upload size={15} /> Mon image
          <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) { setChallenge(null); setUploaded(URL.createObjectURL(file)) } }} />
        </label>
        <button type="button" onClick={() => setGrade(neutralGrade())} className="flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-ink"><RotateCcw size={15} /> Remettre à zéro</button>
        <button type="button" onClick={exportImage} className="flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-[13px] font-semibold text-black"><Download size={15} /> Exporter</button>
      </div>
    </div>

    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="min-w-0">
        <div className="relative grid min-h-[48vh] place-items-center overflow-hidden rounded-2xl border border-line bg-black">
          <canvas ref={view} className="max-h-[62vh] w-auto max-w-full" aria-label="Image étalonnée" />
          <button type="button" onPointerDown={() => setBefore(true)} onPointerUp={() => setBefore(false)} onPointerLeave={() => setBefore(false)}
            className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-3 py-1.5 text-[12px] text-white backdrop-blur">Maintenir : voir l’original</button>
          {mode === 'log' && <span className="absolute right-3 top-3 rounded-md bg-black/70 px-2 py-1 font-mono text-[11px] text-white/80">LOG{activeGrade.lut ? ' + LUT Rec.709' : ''}</span>}
        </div>
        <div className="mt-3 grid gap-3 rounded-2xl border border-line bg-panel p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segmented size="sm" value={scope} onChange={setScope} options={[{ value: 'waveform', label: 'Forme d’onde' }, { value: 'parade', label: 'Parade RVB' }, { value: 'vectorscope', label: 'Vectorscope' }, { value: 'histogram', label: 'Histogramme' }]} />
          </div>
          <canvas ref={scopeCanvas} width={scope === 'vectorscope' ? 300 : 640} height={scope === 'vectorscope' ? 300 : 220} className={`rounded-lg bg-black ${scope === 'vectorscope' ? 'mx-auto h-[300px] w-[300px]' : 'h-[220px] w-full'}`} aria-label="Scope en direct" />
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {IMAGES.map((item) => <button key={item.id} type="button" title={item.label} onClick={() => { setUploaded(null); setChallenge(null); setImage(item.id) }}
            className={`h-16 shrink-0 overflow-hidden rounded-lg border-2 ${!uploaded && image === item.id ? 'border-accent' : 'border-transparent'}`}>
            <img src={item.url} alt={item.label} className="h-full w-auto object-cover" loading="lazy" />
          </button>)}
        </div>
      </div>

      <aside className="grid content-start gap-4 rounded-2xl border border-line bg-panel p-5">
        <Segmented size="sm" value={panel} onChange={setPanel} options={[{ value: 'primaire', label: 'Primaire' }, { value: 'secondaire', label: 'TSL' }, { value: 'looks', label: 'Looks' }, { value: 'defis', label: 'Défis' }]} />
        {!challenge && <div className="grid gap-1.5">
          <span className="text-[12px] text-mute">Type d’image</span>
          <Segmented size="sm" value={mode} onChange={setMode} options={[{ value: 'normal', label: 'Normale' }, { value: 'log', label: 'Log' }, { value: 'dominante', label: 'Dominante' }]} />
        </div>}

        {panel === 'primaire' && <>
          {mode === 'log' && <label className="flex items-center justify-between rounded-xl bg-well px-3 py-2.5 text-[13px] text-soft">LUT Rec.709 <Toggle label="LUT Rec.709" checked={grade.lut} onChange={(lut) => patch({ lut })} /></label>}
          <Slider label="Température" value={grade.temperature} min={-100} max={100} step={1} format={(value) => `${value > 0 ? '+' : ''}${value}`} onChange={(temperature) => patch({ temperature })} />
          <Slider label="Teinte (vert ↔ magenta)" value={grade.tint} min={-100} max={100} step={1} format={(value) => `${value > 0 ? '+' : ''}${value}`} onChange={(tint) => patch({ tint })} />
          <Slider label="Exposition" value={grade.exposure} min={-3} max={3} step={0.05} format={(value) => `${value > 0 ? '+' : ''}${num(value, 2)} IL`} onChange={(exposure) => patch({ exposure })} />
          <Slider label="Contraste" value={grade.contrast} min={0.5} max={2.6} step={0.01} format={(value) => num(value, 2)} onChange={(contrast) => patch({ contrast })} hint={`Pivot à ${num(grade.pivot * 100)} % : ce niveau ne bouge pas.`} />
          <Slider label="Saturation" value={grade.saturation} min={0} max={2} step={0.01} format={(value) => `${Math.round(value * 100)} %`} onChange={(saturation) => patch({ saturation })} />
          <div className="grid grid-cols-3 gap-3 pt-2">
            <ColorWheel label="Lift" value={grade.lift} onChange={(lift) => patch({ lift })} />
            <ColorWheel label="Gamma" value={grade.gamma} onChange={(gamma) => patch({ gamma })} />
            <ColorWheel label="Gain" value={grade.gain} onChange={(gain) => patch({ gain })} />
          </div>
          <p className="text-[11px] leading-snug text-mute">Lift = ombres, gamma = tons moyens, gain = hautes lumières. Double-clic sur une roue pour la recentrer.</p>
        </>}

        {panel === 'secondaire' && <>
          <div className="flex flex-wrap gap-1.5">{HSL_BANDS.map((name) => <button key={name} type="button" onClick={() => setBand(name)} className={`rounded-lg border px-2.5 py-1 text-[12px] capitalize ${band === name ? 'border-accent text-ink' : 'border-line text-mute'}`}>{name}</button>)}</div>
          <Slider label="Teinte" value={grade.hsl[band].hue} min={-45} max={45} step={1} format={(value) => `${value > 0 ? '+' : ''}${value}°`} onChange={(hue) => patch({ hsl: { ...grade.hsl, [band]: { ...grade.hsl[band], hue } } })} />
          <Slider label="Saturation" value={grade.hsl[band].sat} min={0} max={2} step={0.01} format={(value) => `${Math.round(value * 100)} %`} onChange={(sat) => patch({ hsl: { ...grade.hsl, [band]: { ...grade.hsl[band], sat } } })} />
          <Slider label="Luminance" value={grade.hsl[band].lum} min={-1} max={1} step={0.01} format={(value) => `${value > 0 ? '+' : ''}${Math.round(value * 100)}`} onChange={(lum) => patch({ hsl: { ...grade.hsl, [band]: { ...grade.hsl[band], lum } } })} />
          <p className="text-[12px] leading-relaxed text-mute">Les carnations vivent dans l’<b className="text-soft">orange</b> (et un peu le rouge et le jaune). Vérifiez toujours le vectorscope : la peau doit rester sur sa ligne.</p>
        </>}

        {panel === 'looks' && <div className="grid gap-2">
          {LOOKS.map((look) => <button key={look.name} type="button" onClick={() => { const next = look.grade(); setGrade(mode === 'log' ? { ...next, lut: true } : next) }} className="rounded-xl border border-line bg-well px-4 py-3 text-left hover:border-[#5fb3d9]">
            <div className="text-[14px] font-semibold text-ink">{look.name}</div><div className="text-[12px] text-mute">{look.usage}</div>
          </button>)}
          <p className="text-[12px] leading-relaxed text-mute">Un look est un point de départ : ajustez ensuite la primaire pour votre image, surtout la peau et l’exposition.</p>
        </div>}

        {panel === 'defis' && <div className="grid gap-2">
          {CHALLENGES.map((item) => <button key={item.id} type="button" onClick={() => { setChallenge(item); setGrade(neutralGrade()) }} className={`rounded-xl border px-4 py-3 text-left ${challenge?.id === item.id ? 'border-[#5fb3d9] bg-[#5fb3d9]/10' : 'border-line bg-well hover:border-[#5fb3d9]'}`}>
            <div className="text-[14px] font-semibold text-ink">{item.title}</div><div className="mt-0.5 text-[12px] text-mute">Objectif : {item.target}</div>
          </button>)}
          {challenge && <div className={`rounded-xl border px-4 py-3 ${result?.ok ? 'border-emerald-400/60 bg-emerald-400/10' : 'border-line bg-well'}`}>
            <p className="text-[13px] leading-relaxed text-soft">{challenge.brief}</p>
            <div className="mt-2 flex items-center gap-2 text-[14px] font-semibold text-ink">{result?.ok ? <CheckCircle2 size={18} className="text-emerald-300" /> : <Circle size={18} className="text-mute" />}{result?.ok ? 'Défi réussi' : 'En cours'} <span className="font-mono text-[12px] font-normal text-mute">{result?.detail}</span></div>
            <button type="button" onClick={() => setChallenge(null)} className="mt-2 text-[12px] text-mute underline-offset-2 hover:underline">Quitter le défi</button>
          </div>}
        </div>}
      </aside>
    </div>
  </div>
}
