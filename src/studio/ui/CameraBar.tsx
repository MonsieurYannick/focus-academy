import { useEffect, useRef, useState } from 'react'
import { Camera, Clapperboard, Download, X } from 'lucide-react'
import { APERTURES, formatAperture, formatShutter, formatStops, ISOS, SHUTTERS } from '../../lib/photometry'
import { body as getBody, lens as getLens } from '../../lib/gear'
import { constrainToGear, effectiveShutter, flashCoverage, maxAperture, meter, type Settings } from '../model'
import { useStudio } from '../store'
import { cx, Dial, Segmented, Toggle } from './controls'

const KELVINS = [2800, 3200, 3600, 4300, 5000, 5500, 6000, 6500, 7500]
const ANGLES = [45, 90, 144, 172.8, 180, 270, 360]
const NDS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

/** Histogramme réel calculé sur les pixels de la vue photo. */
function Histogram({ canvas }: { canvas: HTMLCanvasElement | null }) {
  const target = useRef<HTMLCanvasElement>(null)
  const [clip, setClip] = useState({ shadows: 0, highlights: 0 })
  useEffect(() => {
    if (!canvas) return
    const sample = document.createElement('canvas')
    sample.width = 160
    sample.height = 120
    const sampleContext = sample.getContext('2d', { willReadFrequently: true })
    const compute = () => {
      const output = target.current?.getContext('2d')
      if (!sampleContext || !output || !canvas.width) return
      sampleContext.drawImage(canvas, 0, 0, sample.width, sample.height)
      const { data } = sampleContext.getImageData(0, 0, sample.width, sample.height)
      const bins = [new Array(64).fill(0), new Array(64).fill(0), new Array(64).fill(0), new Array(64).fill(0)]
      let low = 0
      let high = 0
      for (let index = 0; index < data.length; index += 4) {
        const r = data[index]; const g = data[index + 1]; const b = data[index + 2]
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
        bins[0][r >> 2]++; bins[1][g >> 2]++; bins[2][b >> 2]++; bins[3][Math.min(63, Math.round(luma) >> 2)]++
        if (luma <= 3) low++
        if (r >= 252 || g >= 252 || b >= 252) high++
      }
      const pixels = data.length / 4
      setClip({ shadows: low / pixels, highlights: high / pixels })
      const width = output.canvas.width
      const height = output.canvas.height
      output.clearRect(0, 0, width, height)
      const peak = Math.max(...bins[3].slice(1, 63), ...bins[0].slice(1, 63), 1)
      const colors = ['rgba(255,80,80,0.5)', 'rgba(80,255,120,0.45)', 'rgba(90,140,255,0.5)', 'rgba(255,255,255,0.55)']
      output.globalCompositeOperation = 'lighter'
      bins.forEach((channel, channelIndex) => {
        output.fillStyle = colors[channelIndex]
        output.beginPath()
        output.moveTo(0, height)
        channel.forEach((count: number, bin: number) => output.lineTo((bin / 63) * width, height - Math.min(1, count / peak) * height))
        output.lineTo(width, height)
        output.fill()
      })
      output.globalCompositeOperation = 'source-over'
    }
    // Recalcul seulement après un changement (scène, réglages, vue) : lire l'image en continu
    // obligerait la carte graphique — ou le processeur en 3D logicielle — à travailler sans arrêt.
    let timers: number[] = []
    const schedule = () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers = [250, 900, 2500].map((delay) => window.setTimeout(compute, delay))
    }
    schedule()
    const unsubscribe = useStudio.subscribe((state, previous) => {
      if (state.scene !== previous.scene || state.quality !== previous.quality || state.view !== previous.view) schedule()
    })
    window.addEventListener('resize', schedule)
    return () => {
      unsubscribe()
      window.removeEventListener('resize', schedule)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [canvas])
  return <div className="relative">
    <canvas ref={target} width={200} height={64} className="h-16 w-[200px] rounded-md bg-black/60" aria-label="Histogramme de la photo" />
    {clip.highlights > 0.01 && <span className="absolute right-1 top-1 rounded bg-rose-500 px-1 font-mono text-[9px] font-bold text-white">HL {Math.round(clip.highlights * 100)}%</span>}
    {clip.shadows > 0.25 && <span className="absolute left-1 top-1 rounded bg-sky-500 px-1 font-mono text-[9px] font-bold text-white">BL {Math.round(clip.shadows * 100)}%</span>}
  </div>
}

/** Échelle d'exposition −3…+3 IL avec aiguille. */
function MeterScale({ offset }: { offset: number }) {
  const clamped = Number.isFinite(offset) ? Math.max(-3.2, Math.min(3.2, offset)) : -3.2
  const good = Math.abs(offset) <= 0.35
  return <div className="relative h-7 w-[180px]">
    <div className="absolute inset-x-0 top-3 flex justify-between">
      {[-3, -2, -1, 0, 1, 2, 3].map((tick) => <span key={tick} className="flex flex-col items-center">
        <span className={cx('w-px', tick === 0 ? 'h-3 bg-ink' : 'h-2 bg-mute')} />
        <span className="mt-0.5 font-mono text-[9px] text-mute">{tick > 0 ? `+${tick}` : tick}</span>
      </span>)}
    </div>
    <span className={cx('absolute top-0 h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[8px] border-x-transparent transition-all duration-200', good ? 'border-t-emerald-400' : 'border-t-amber-400')}
      style={{ left: `${((clamped + 3.2) / 6.4) * 100}%` }} />
  </div>
}

export function CameraBar({ photoCanvas, onShoot }: { photoCanvas: HTMLCanvasElement | null; onShoot: () => void }) {
  const scene = useStudio((state) => state.scene)
  const update = useStudio((state) => state.update)
  const settings = scene.settings
  const set = (changes: Partial<Settings>) => update((current) => constrainToGear({ ...current, settings: { ...current.settings, ...changes } }))
  const reading = meter(scene)
  const offset = reading.offset
  const cam = getBody(scene.camera.body)
  const optic = getLens(scene.camera.lens)
  const usesFlash = scene.lights.some((light) => light.enabled && light.device && !light.device.startsWith('window') && settings.mode === 'photo')
  const coverage = flashCoverage(scene)
  const aboveSync = settings.mode === 'photo' && usesFlash && coverage < 1 && cam.sync !== null
  const apertures = APERTURES.filter((value) => value >= maxAperture(scene) - 0.06 && value <= optic.apertureMin)
  const isos = [...new Set([cam.isoMin, ...ISOS.filter((value) => value >= cam.isoMin && value <= cam.isoMax)])].sort((a, b) => a - b)
  const shutters = SHUTTERS.filter((item) => item.value >= cam.fastest - 1e-9).map((item) => item.value)
  const fps = cam.fps ?? [24]

  const switchMode = (mode: Settings['mode']) => set({ mode })

  return <div className="flex flex-wrap items-end gap-x-5 gap-y-3 border-t border-line bg-panel px-4 py-3">
    <div className="grid gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">Mode</span>
      <Segmented size="sm" value={settings.mode} onChange={(mode) => { if ((mode === 'photo' && cam.photo) || (mode === 'video' && cam.fps)) switchMode(mode) }} options={[{ value: 'photo', label: <><Camera size={13} /> Photo</>, title: cam.photo ? 'Photo' : `${cam.name} : caméra vidéo uniquement` }, { value: 'video', label: <><Clapperboard size={13} /> Vidéo</>, title: cam.fps ? 'Vidéo' : `${cam.name} : ne filme pas` }]} />
    </div>
    <div className="grid w-[112px]"><Dial label="Ouverture" values={apertures} value={settings.aperture} format={(value) => `f/${String(value).replace('.', ',')}`} onChange={(aperture) => set({ aperture })} /></div>
    {settings.mode === 'photo'
      ? <div className="grid w-[112px]"><Dial label="Vitesse" values={shutters} value={settings.shutter} format={formatShutter} onChange={(shutter) => set({ shutter })} warning={aboveSync} /></div>
      : <>
        <div className="grid w-[112px]"><Dial label="Cadence" values={fps} value={settings.fps} format={(value) => `${value} i/s`} onChange={(fps) => set({ fps })} /></div>
        <div className="grid w-[104px]"><Dial label="Obturateur" values={ANGLES} value={settings.shutterAngle} format={(value) => `${String(value).replace('.', ',')}°`} onChange={(shutterAngle) => set({ shutterAngle })} /></div>
        <div className="grid w-[92px]"><Dial label="Filtre ND" values={NDS} value={settings.ndStops} format={(value) => (value ? `ND ${value}` : 'aucun')} onChange={(ndStops) => set({ ndStops })} /></div>
      </>}
    <div className="grid w-[104px]"><Dial label="ISO" values={isos} value={settings.iso} format={(value) => String(value)} onChange={(iso) => set({ iso })} /></div>
    <div className="grid w-[124px]"><Dial label="Balance" values={KELVINS} value={settings.kelvin} format={(value) => `${value} K`} onChange={(kelvin) => set({ kelvin })} /></div>
    <label className="grid gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">N&amp;B</span>
      <span className="flex h-9 items-center"><Toggle label="Noir et blanc" checked={settings.monochrome} onChange={(monochrome) => set({ monochrome })} /></span>
    </label>

    <div className="ml-auto flex items-end gap-4">
      <div className="grid gap-1">
        <span className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">
          Posemètre
          <span className={cx('font-mono text-[11px] normal-case tracking-normal', Math.abs(offset) <= 0.35 ? 'text-emerald-300' : 'text-amber-300')}>{formatStops(offset)} IL</span>
        </span>
        <MeterScale offset={offset} />
        <span className="font-mono text-[11px] text-soft">Mesuré {formatAperture(reading.aperture)} · réglé f/{String(settings.aperture).replace('.', ',')}{settings.mode === 'video' ? ` · 1/${Math.round(1 / effectiveShutter(settings))} s` : ''}</span>
      </div>
      <Histogram canvas={photoCanvas} />
      <button type="button" onClick={onShoot} title="Déclencher (barre d’espace)"
        className="grid h-16 w-16 place-items-center rounded-full border-4 border-white/20 bg-accent text-black shadow-lg shadow-accent/20 transition-transform hover:scale-105 active:scale-95">
        <Camera size={22} />
      </button>
    </div>
    {aboveSync && <p className="w-full text-[12px] text-amber-300">Au-delà de la synchro du {cam.name} ({formatShutter(cam.sync!)}), le rideau de l’obturateur masque une partie de l’image pendant l’éclair : regardez le bas de la photo.</p>}
    {settings.mode === 'photo' && cam.sync === null && <p className="w-full text-[12px] text-amber-300">Le {cam.name} n’est pas prévu pour le flash : seules les lumières continues comptent.</p>}
  </div>
}

export function FilmStrip() {
  const shots = useStudio((state) => state.shots)
  const removeShot = useStudio((state) => state.removeShot)
  const [open, setOpen] = useState<string | null>(null)
  const current = shots.find((shot) => shot.id === open)
  if (!shots.length) return null
  return <>
    <div className="flex gap-2 overflow-x-auto border-t border-line bg-panel px-4 py-2">
      {shots.map((shot) => <button key={shot.id} type="button" onClick={() => setOpen(shot.id)} className="group relative h-20 shrink-0 overflow-hidden rounded-md border border-line hover:border-accent">
        <img src={shot.url} alt={shot.caption} className="h-full w-auto" />
        <span className="absolute inset-x-0 bottom-0 truncate bg-black/70 px-1.5 py-0.5 text-left font-mono text-[9px] text-white/80">{shot.caption}</span>
      </button>)}
    </div>
    {current && <div className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-8 backdrop-blur" onClick={() => setOpen(null)}>
      <figure className="grid max-h-full max-w-5xl gap-3" onClick={(event) => event.stopPropagation()}>
        <img src={current.url} alt={current.caption} className="max-h-[78vh] w-auto rounded-lg object-contain" />
        <figcaption className="flex items-center justify-between gap-4 font-mono text-[12px] text-soft">
          <span>{current.caption}</span>
          <span className="flex gap-2">
            <a href={current.url} download={`focus-${current.id}.png`} className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 font-sans font-semibold text-black"><Download size={14} /> Télécharger</a>
            <button type="button" onClick={() => { removeShot(current.id); setOpen(null) }} className="rounded-lg border border-line px-3 py-1.5 font-sans text-soft hover:text-ink">Supprimer</button>
            <button type="button" aria-label="Fermer" onClick={() => setOpen(null)} className="grid h-8 w-8 place-items-center rounded-lg text-soft hover:text-ink"><X size={16} /></button>
          </span>
        </figcaption>
      </figure>
    </div>}
  </>
}
