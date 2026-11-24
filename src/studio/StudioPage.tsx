import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Columns2, Image, Move3d, Redo2, RotateCw, Undo2, View } from 'lucide-react'
import { formatShutter } from '../lib/photometry'
import { effectiveShutter } from './model'
import { PhotoView } from './scene/PhotoView'
import { PlateauView } from './scene/PlateauView'
import { useStudio, type Quality, type ViewMode } from './store'
import { CameraBar, FilmStrip } from './ui/CameraBar'
import { cx, IconButton, Segmented } from './ui/controls'
import { Inspector } from './ui/Inspector'
import { Sidebar } from './ui/Sidebar'
import { graphicsSupport, WebGLGuard } from './scene/WebGLGuard'
import { setLocked, useFreeTier, watermarked } from './freeTier'
import { useAccount } from '../account/store'
import { useProgress } from '../courses/progress'

function Logo() {
  return <Link to="/" className="flex items-center gap-2.5" title="Retour aux cours">
    <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="none" stroke="#f5b544" strokeWidth="2.5" /><circle cx="16" cy="16" r="4" fill="#f5b544" /></svg>
    <div className="leading-none">
      <div className="text-[14px] font-bold tracking-[0.18em]">FOCUS</div>
      <div className="text-[9px] font-medium tracking-[0.3em] text-mute">ACADEMY</div>
    </div>
  </Link>
}

function ViewLabel({ children }: { children: React.ReactNode }) {
  return <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-md bg-black/60 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur">{children}</span>
}

export function StudioPage() {
  const view = useStudio((state) => state.view)
  const setView = useStudio((state) => state.setView)
  const quality = useStudio((state) => state.quality)
  const setQuality = useStudio((state) => state.setQuality)
  const undo = useStudio((state) => state.undo)
  const redo = useStudio((state) => state.redo)
  const canUndo = useStudio((state) => state.past.length > 0)
  const canRedo = useStudio((state) => state.future.length > 0)
  const gizmo = useStudio((state) => state.gizmo)
  const setGizmo = useStudio((state) => state.setGizmo)
  const selection = useStudio((state) => state.selection)
  const sceneName = useStudio((state) => state.scene.name)
  const addShot = useStudio((state) => state.addShot)
  const [photoCanvas, setPhotoCanvas] = useState<HTMLCanvasElement | null>(null)
  const free = useFreeTier()
  const accountStatus = useAccount((state) => state.status)
  const user = useAccount((state) => state.user)
  const savedMissions = useProgress((state) => state.missions)

  // Une fois l'accès connu : les élèves retrouvent leur scène enregistrée (non lue pour la version gratuite).
  useEffect(() => {
    if (accountStatus !== 'loading' && !free) useStudio.persist.rehydrate()
  }, [accountStatus, free])
  // Missions réussies enregistrées sur le compte (autre appareil, autre navigateur).
  useEffect(() => {
    const ids = Object.keys(savedMissions)
    const { completed } = useStudio.getState()
    if (ids.some((id) => !completed.includes(id))) useStudio.setState({ completed: [...new Set([...completed, ...ids])] })
  }, [savedMissions])
  const [params, setParams] = useSearchParams()

  // Ouverture depuis une leçon : /studio?mission=rembrandt ou /studio?decor=packshot
  useEffect(() => {
    const mission = params.get('mission')
    const decor = params.get('decor')
    // Attendre de connaître le compte : les verrous de la version gratuite en dépendent.
    if ((!mission && !decor) || accountStatus === 'loading') return
    const state = useStudio.getState()
    if (mission) state.startMission(mission)
    else if (decor) import('./sets').then(({ SETS }) => {
      const set = SETS.find((item) => item.id === decor)
      if (set && !setLocked(set.id)) { state.replace(set.build()); state.setPanel('scene') }
    })
    setParams({}, { replace: true })
  }, [params, setParams, accountStatus])
  const [flash, setFlash] = useState(0)

  const shoot = useCallback(() => {
    if (useStudio.getState().view === 'plateau') { setView('split'); return }
    if (!photoCanvas) return
    const { scene } = useStudio.getState()
    const settings = scene.settings
    const caption = settings.mode === 'photo'
      ? `f/${settings.aperture} · ${formatShutter(settings.shutter)} · ISO ${settings.iso} · ${scene.camera.focal} mm`
      : `f/${settings.aperture} · ${settings.fps} i/s · 1/${Math.round(1 / effectiveShutter(settings))} · ND${settings.ndStops} · ISO ${settings.iso}`
    setFlash((value) => value + 1)
    // Version gratuite : la photo enregistrée porte un filigrane.
    const output = free ? watermarked(photoCanvas) : photoCanvas
    output.toBlob((blob) => {
      if (!blob) return
      addShot({ id: Date.now().toString(36), url: URL.createObjectURL(blob), takenAt: Date.now(), caption })
    }, 'image/png')
  }, [photoCanvas, addShot, setView, free])

  // Qualité de départ selon la carte graphique (tant que l'élève n'a pas choisi lui-même) :
  // 3D logicielle → une seule vue en Éco ; puce intégrée (Intel UHD, Radeon Graphics…) → Éco.
  const support = graphicsSupport()
  const software = support.ok && support.software
  const adaptNote = useStudio((state) => state.adaptNote)
  useEffect(() => {
    const state = useStudio.getState()
    if (!support.ok || !state.qualityAuto) return
    if (support.tier === 'software') {
      state.setQuality('lite', true)
      if (state.view === 'split') state.setView('photo')
    } else if (support.tier === 'integrated') {
      state.setQuality('eco', true)
    }
  }, [support])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, select')) return
      const meta = event.metaKey || event.ctrlKey
      if (meta && event.key.toLowerCase() === 'z') { event.preventDefault(); if (event.shiftKey) redo(); else undo(); return }
      if (meta && event.key.toLowerCase() === 'y') { event.preventDefault(); redo(); return }
      if (meta) return
      if (event.code === 'Space') { event.preventDefault(); shoot() }
      else if (event.key === '1') setView('split')
      else if (event.key === '2') setView('plateau')
      else if (event.key === '3') setView('photo')
      else if (event.key.toLowerCase() === 'r') setGizmo(gizmo === 'rotate' ? 'translate' : 'rotate')
      else if (event.key === 'Escape') useStudio.getState().select('')
      else if (event.key === 'Delete' || event.key === 'Backspace') {
        const { selection: id, update, select } = useStudio.getState()
        if (id.startsWith('light-') || id.startsWith('prop-')) {
          update((scene) => ({ ...scene, lights: scene.lights.filter((light) => light.id !== id), props: scene.props.filter((prop) => prop.id !== id) }))
          select('')
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [undo, redo, shoot, setView, setGizmo, gizmo])

  const showPlateau = view !== 'photo'
  const showPhoto = view !== 'plateau'

  return <div className="flex h-full min-h-[640px] flex-col bg-app">
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-line bg-panel px-4">
      <Logo />
      <span className="hidden h-6 w-px bg-line md:block" />
      <div className="hidden min-w-0 md:block">
        <div className="text-[11px] uppercase tracking-[0.14em] text-mute">Studio 3D</div>
        <div className="truncate text-[13px] font-medium text-ink">{sceneName}</div>
      </div>
      {software && <span className="hidden rounded-md bg-amber-500/15 px-2 py-1 text-[11px] text-amber-200 lg:inline" title={`Rendu : ${support.renderer}`}>3D logicielle · mode léger</span>}
      {adaptNote && !software && <span className="hidden rounded-md bg-sky-500/15 px-2 py-1 text-[11px] text-sky-200 lg:inline" title={support.renderer}>{adaptNote}</span>}
      {free && accountStatus !== 'loading' && <Link to={user ? '/acces' : '/inscription'} className="hidden items-center gap-1.5 rounded-md bg-accent/15 px-2.5 py-1 text-[12px] font-medium text-accent hover:bg-accent/25 md:flex" title="Missions, décors et matériel pro réservés aux élèves inscrits ; photos avec filigrane ; scène non sauvegardée">Version gratuite · Tout débloquer</Link>}
      <div className="ml-auto flex items-center gap-2">
        <IconButton label="Annuler (Ctrl+Z)" onClick={undo} disabled={!canUndo}><Undo2 size={16} /></IconButton>
        <IconButton label="Rétablir (Ctrl+Maj+Z)" onClick={redo} disabled={!canRedo}><Redo2 size={16} /></IconButton>
        {selection === 'subject' && view !== 'photo' && <IconButton label="Tourner le modèle avec la poignée (R)" onClick={() => setGizmo(gizmo === 'rotate' ? 'translate' : 'rotate')} active={gizmo === 'rotate'}><RotateCw size={16} /></IconButton>}
        <span className="mx-1 h-6 w-px bg-line" />
        <div className="w-[260px]">
          <Segmented<ViewMode> size="sm" value={view} onChange={setView} options={[
            { value: 'split', label: <><Columns2 size={13} /> Les deux</>, title: 'Plateau et photo côte à côte (1)' },
            { value: 'plateau', label: <><Move3d size={13} /> Plateau</>, title: 'Plateau 3D (2)' },
            { value: 'photo', label: <><Image size={13} /> Photo</>, title: 'Vue de l’appareil (3)' },
          ]} />
        </div>
        <label className="flex items-center gap-1.5 text-[12px] text-mute" title="Qualité du rendu : ombres, profondeur de champ, résolution">
          <View size={14} />
          <select value={quality} onChange={(event) => setQuality(event.target.value as Quality)} className="h-8 rounded-lg border border-line bg-well px-2 text-[12px] text-soft outline-none" aria-label="Qualité du rendu">
            <option value="lite">Très léger</option>
            <option value="eco">Éco</option>
            <option value="standard">Standard</option>
            <option value="ultra">Ultra</option>
          </select>
        </label>
      </div>
    </header>

    <div className="flex min-h-0 flex-1">
      <aside className="hidden w-[300px] shrink-0 border-r border-line bg-panel lg:block"><Sidebar /></aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <div className={cx('grid min-h-0 flex-1 gap-px bg-line', view === 'split' ? 'grid-cols-2' : 'grid-cols-1')}>
          {showPlateau && <div className="relative min-h-0 min-w-0 bg-app">
            <ViewLabel>Plateau</ViewLabel>
            <WebGLGuard><PlateauView /></WebGLGuard>
            <p className="pointer-events-none absolute bottom-3 left-3 text-[11px] text-white/45">Glisser : tourner · Clic droit : déplacer · Molette : zoom · Cliquer un objet pour le régler</p>
          </div>}
          {showPhoto && <div className="relative min-h-0 min-w-0 bg-black">
            <ViewLabel>Photo</ViewLabel>
            <WebGLGuard><PhotoView onCanvas={setPhotoCanvas} /></WebGLGuard>
            {flash > 0 && <div key={flash} className="shutter-flash pointer-events-none absolute inset-0 bg-white" />}
          </div>}
        </div>
        <CameraBar photoCanvas={showPhoto ? photoCanvas : null} onShoot={shoot} />
        <FilmStrip />
      </main>
      <aside className="hidden w-[320px] shrink-0 border-l border-line bg-panel xl:block"><Inspector /></aside>
    </div>
  </div>
}
