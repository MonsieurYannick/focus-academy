import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Brush, Columns2, Download, Eraser, Layers, Maximize2, RotateCcw, Upload } from 'lucide-react'
import { Segmented, Slider, Toggle, num } from '../studio/ui/controls'
import { PORTRAITS, portraitUrl } from './portraits'
import { applyExposure, blurPlane, clonePlane, compose, fromImageData, healSpot, helperView, highPassView, mix, paintDodgeBurn, separate, toImageData, type Plane } from './retouch'

type Tool = 'frequences' | 'correcteur' | 'dodge-burn' | 'comparer'
type FrequencyView = 'resultat' | 'basse' | 'haute' | 'flou'

/** Portrait déjà retouché par un professionnel : référence d'observation, sans « avant ». */
const REFERENCE_ID = 'peau-foncee-beaute'

const TOOLS: { id: Tool; label: string; hint: string }[] = [
  { id: 'frequences', label: 'Fréquences', hint: 'Séparez la couleur et les tons (basse fréquence) de la texture (haute fréquence), puis lissez les tons sans toucher aux pores.' },
  { id: 'correcteur', label: 'Correcteur', hint: 'Cliquez sur un bouton, une petite tache ou un poil isolé : seule la texture est remplacée par celle d’une zone voisine saine.' },
  { id: 'dodge-burn', label: 'Dodge & burn', hint: 'Peignez à très faible flux pour éclaircir les creux et assombrir les bosses. Activez la vue d’aide pour voir les irrégularités.' },
  { id: 'comparer', label: 'Avant / après', hint: 'Faites glisser la séparation pour juger la retouche : elle doit se voir dans l’ensemble, jamais dans le détail.' },
]

const MAX_SIZE = 1600

async function loadPlane(source: string): Promise<Plane> {
  const image = new Image()
  image.decoding = 'async'
  image.src = source
  await image.decode()
  const scale = Math.min(1, MAX_SIZE / Math.max(image.naturalWidth, image.naturalHeight))
  const width = Math.round(image.naturalWidth * scale)
  const height = Math.round(image.naturalHeight * scale)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.drawImage(image, 0, 0, width, height)
  return fromImageData(context.getImageData(0, 0, width, height))
}

export function RetouchLab() {
  const [params] = useSearchParams()
  const [portrait, setPortrait] = useState(() => PORTRAITS.some((item) => item.id === params.get('portrait')) ? params.get('portrait')! : PORTRAITS[0].id)
  const [uploaded, setUploaded] = useState<string | null>(null)
  const [tool, setTool] = useState<Tool>(() => (TOOLS.some((item) => item.id === params.get('outil')) ? params.get('outil') as Tool : 'frequences'))
  const [original, setOriginal] = useState<Plane | null>(null)
  const [loading, setLoading] = useState(true)
  // Réglages
  const [radius, setRadius] = useState(4)
  const [smooth, setSmooth] = useState(0)
  const [smoothRadius, setSmoothRadius] = useState(18)
  const [texture, setTexture] = useState(1)
  const [frequencyView, setFrequencyView] = useState<FrequencyView>('resultat')
  const [healRadius, setHealRadius] = useState(10)
  const [heals, setHeals] = useState<{ x: number; y: number; r: number }[]>([])
  const [brush, setBrush] = useState(40)
  const [flow, setFlow] = useState(0.04)
  const [mode, setMode] = useState<'dodge' | 'burn'>('dodge')
  const [helper, setHelper] = useState(false)
  const [split, setSplit] = useState(0.5)
  const [layerVersion, setLayerVersion] = useState(0)
  const layer = useRef<Float32Array | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const painting = useRef(false)
  // Le dodge & burn a-t-il été peint depuis le chargement du portrait ?
  const [painted, setPainted] = useState(false)

  // Chargement du portrait (ou de la photo de l'élève, qui reste dans le navigateur).
  useEffect(() => {
    let alive = true
    setLoading(true)
    loadPlane(uploaded ?? portraitUrl(portrait)).then((plane) => {
      if (!alive) return
      setOriginal(plane)
      layer.current = new Float32Array(plane.r.length)
      setHeals([])
      setPainted(false)
      setLayerVersion((value) => value + 1)
      setLoading(false)
    }).catch(() => setLoading(false))
    return () => { alive = false }
  }, [portrait, uploaded])

  // Rayon de séparation proportionnel à la taille de l'image (≈ taille d'un pore).
  const scale = original ? Math.max(original.width, original.height) / 1600 : 1
  const separation = useMemo(() => (original ? separate(original, radius * scale) : null), [original, radius, scale])
  const high = useMemo(() => {
    if (!separation) return null
    const edited = clonePlane(separation.high)
    for (const spot of heals) healSpot(edited, spot.x, spot.y, spot.r)
    return edited
  }, [separation, heals])
  const smoothLow = useMemo(() => {
    if (!separation) return null
    return smooth > 0 ? mix(separation.low, blurPlane(separation.low, smoothRadius * scale), smooth) : separation.low
  }, [separation, smooth, smoothRadius, scale])
  const retouched = useMemo(() => (smoothLow && high ? compose(smoothLow, high, texture) : null), [smoothLow, high, texture])
  const plastic = useMemo(() => (original && smooth > 0 && frequencyView === 'flou' ? mix(original, blurPlane(original, smoothRadius * scale), smooth) : null), [original, smooth, smoothRadius, scale, frequencyView])

  const result = useMemo(() => {
    if (!retouched || !layer.current) return null
    return applyExposure(retouched, layer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retouched, layerVersion])

  const shown = useMemo(() => {
    if (!original || !result || !separation) return null
    if (tool === 'frequences') {
      if (frequencyView === 'basse') return smoothLow
      if (frequencyView === 'haute') return high ? highPassView(high) : null
      if (frequencyView === 'flou') return plastic ?? original
      return result
    }
    if (tool === 'dodge-burn' && helper) return helperView(result)
    return result
  }, [original, result, separation, tool, frequencyView, smoothLow, high, plastic, helper])

  // Rendu dans le canvas (avec séparation avant/après en mode comparaison).
  useEffect(() => {
    const element = canvas.current
    if (!element || !shown || !original) return
    element.width = shown.width
    element.height = shown.height
    const context = element.getContext('2d')!
    const data = context.createImageData(shown.width, shown.height)
    toImageData(shown, data)
    if (tool === 'comparer') {
      const before = toImageData(original, context.createImageData(shown.width, shown.height))
      const cut = Math.round(shown.width * split)
      for (let y = 0; y < shown.height; y++) {
        const row = y * shown.width * 4
        data.data.set(before.data.subarray(row, row + cut * 4), row)
      }
    }
    context.putImageData(data, 0, 0)
    if (tool === 'comparer') {
      context.fillStyle = '#f5b544'
      context.fillRect(Math.round(shown.width * split) - 1, 0, 2, shown.height)
    }
  }, [shown, original, tool, split])

  const toImage = useCallback((event: ReactPointerEvent<HTMLCanvasElement>) => {
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    return { x: ((event.clientX - rect.left) / rect.width) * element.width, y: ((event.clientY - rect.top) / rect.height) * element.height, ratio: element.width / rect.width }
  }, [])

  const paint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!original || !layer.current) return
    const point = toImage(event)
    const signed = (event.altKey ? (mode === 'dodge' ? -1 : 1) : (mode === 'dodge' ? 1 : -1)) * flow
    paintDodgeBurn(layer.current, original.width, original.height, point.x, point.y, brush * point.ratio, signed)
    setPainted(true)
    setLayerVersion((value) => value + 1)
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (tool === 'correcteur') {
      const point = toImage(event)
      setHeals((current) => [...current, { x: point.x, y: point.y, r: healRadius * scale }])
    } else if (tool === 'dodge-burn') {
      painting.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
      paint(event)
    } else if (tool === 'comparer') {
      const point = toImage(event)
      setSplit(Math.max(0, Math.min(1, point.x / (original?.width ?? 1))))
      painting.current = true
    }
  }
  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!painting.current) return
    if (tool === 'dodge-burn') paint(event)
    if (tool === 'comparer') setSplit(Math.max(0, Math.min(1, toImage(event).x / (original?.width ?? 1))))
  }
  const onPointerUp = () => { painting.current = false }

  const resetAll = () => {
    setSmooth(0); setTexture(1); setHeals([]); setPainted(false)
    if (layer.current) layer.current.fill(0)
    setLayerVersion((value) => value + 1)
  }

  const exportImage = () => {
    if (!result) return
    const element = document.createElement('canvas')
    element.width = result.width
    element.height = result.height
    const context = element.getContext('2d')!
    context.putImageData(toImageData(result, context.createImageData(result.width, result.height)), 0, 0)
    element.toBlob((blob) => {
      if (!blob) return
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `retouche-${uploaded ? 'photo' : portrait}.png`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 2000)
    }, 'image/png')
  }

  const current = TOOLS.find((item) => item.id === tool)!
  const credit = PORTRAITS.find((item) => item.id === portrait)
  // Une retouche a-t-elle été faite ? Sinon, l'avant / après montre deux images identiques.
  const edited = smooth > 0 || heals.length > 0 || Math.abs(texture - 1) > 0.01 || painted

  return <div className="mx-auto max-w-7xl px-5 py-8">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e58fb3]">Labo</div>
        <h1 className="text-[30px] font-semibold tracking-tight text-ink">Retouche beauté</h1>
      </div>
      <div className="flex gap-2">
        <label className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-ink">
          <Upload size={15} /> Ma photo
          <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) setUploaded(URL.createObjectURL(file)) }} />
        </label>
        <button type="button" onClick={resetAll} className="flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-[13px] text-soft hover:text-ink"><RotateCcw size={15} /> Tout annuler</button>
        <button type="button" onClick={exportImage} className="flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-[13px] font-semibold text-black"><Download size={15} /> Exporter</button>
      </div>
    </div>

    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">
        <div className="mb-3"><Segmented value={tool} onChange={setTool} options={TOOLS.map((item) => ({ value: item.id, label: item.label }))} /></div>
        <div className="relative grid min-h-[60vh] place-items-center overflow-hidden rounded-2xl border border-line bg-black">
          {loading && <div className="absolute inset-0 z-10 grid place-items-center bg-black/60 text-[13px] text-soft">Préparation de l’image…</div>}
          <canvas ref={canvas} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp}
            className={`max-h-[78vh] w-auto max-w-full touch-none ${tool === 'correcteur' || tool === 'dodge-burn' ? 'cursor-crosshair' : tool === 'comparer' ? 'cursor-ew-resize' : ''}`}
            aria-label="Image en cours de retouche" />
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-mute">{current.hint}</p>
      </div>

      <aside className="grid content-start gap-5 rounded-2xl border border-line bg-panel p-5">
        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Portrait</div>
          <div className="grid grid-cols-4 gap-1.5">
            {PORTRAITS.map((item) => <button key={item.id} type="button" title={item.label} onClick={() => { setUploaded(null); setPortrait(item.id) }}
              className={`overflow-hidden rounded-lg border-2 ${!uploaded && portrait === item.id ? 'border-accent' : 'border-transparent'}`}>
              <img src={portraitUrl(item.id)} alt={item.label} className="aspect-[3/4] w-full object-cover" loading="lazy" />
            </button>)}
          </div>
          {!uploaded && <a href={portraitUrl(portrait)} target="_blank" rel="noreferrer" className="mt-2 flex h-9 items-center justify-center gap-2 rounded-lg border border-line text-[12px] font-medium text-soft hover:border-accent hover:text-ink"><Maximize2 size={13} /> Ouvrir en grand pour zoomer</a>}
          {!uploaded && portrait === REFERENCE_ID && <p className="mt-2 rounded-lg bg-well px-2.5 py-2 text-[11px] leading-relaxed text-soft">Cette photo a déjà été retouchée par un professionnel : il n’existe pas d’« avant ». Elle sert à <b className="text-ink">observer</b> une retouche haut de gamme, en l’ouvrant en grand et en zoomant sur la peau, les yeux, les lumières.</p>}
          {!uploaded && credit && <p className="mt-2 text-[11px] text-mute">Photo : <a href={credit.source} target="_blank" rel="noreferrer" className="underline">{credit.author}</a> (Unsplash)</p>}
          {uploaded && <p className="mt-2 text-[11px] text-mute">Votre photo reste sur cet appareil : elle n’est envoyée nulle part.</p>}
        </div>

        {tool === 'frequences' && <>
          <Slider label="Rayon de séparation" value={radius} min={1} max={12} step={0.5} format={(value) => `${num(value)} px`} onChange={setRadius} hint="La taille d’un pore : en dessous, la texture part dans la haute fréquence." />
          <div className="grid gap-1.5"><span className="text-[13px] text-soft">Afficher</span>
            <Segmented size="sm" value={frequencyView} onChange={setFrequencyView} options={[{ value: 'resultat', label: 'Résultat' }, { value: 'basse', label: 'Basse' }, { value: 'haute', label: 'Haute' }, { value: 'flou', label: 'Plastique' }]} />
          </div>
          <Slider label="Lisser les tons (basse fréquence)" value={smooth} min={0} max={1} step={0.01} format={(value) => `${Math.round(value * 100)} %`} onChange={setSmooth} hint="Uniformise rougeurs et taches de couleur. Comparez avec la vue « Plastique » : même étendue de flou, mais appliquée à toute l’image, texture comprise." />
          <Slider label="Étendue du lissage" value={smoothRadius} min={6} max={40} step={1} format={(value) => `${value} px`} onChange={setSmoothRadius} />
          <Slider label="Intensité de la texture" value={texture} min={0} max={1.5} step={0.01} format={(value) => `${Math.round(value * 100)} %`} onChange={setTexture} hint="100 % = texture d’origine. Ne descendez jamais à 0 : c’est la peau « plastique »." />
        </>}

        {tool === 'correcteur' && <>
          <Slider label="Taille du correcteur" value={healRadius} min={4} max={40} step={1} format={(value) => `${value} px`} onChange={setHealRadius} hint="À peine plus grand que le défaut." />
          <div className="flex items-center justify-between text-[13px] text-soft"><span>{heals.length} correction{heals.length > 1 ? 's' : ''}</span>
            <button type="button" disabled={!heals.length} onClick={() => setHeals((current) => current.slice(0, -1))} className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[12px] disabled:opacity-40"><Eraser size={13} /> Annuler la dernière</button>
          </div>
        </>}

        {tool === 'dodge-burn' && <>
          <div className="grid gap-1.5"><span className="text-[13px] text-soft">Pinceau</span>
            <Segmented size="sm" value={mode} onChange={setMode} options={[{ value: 'dodge', label: <><Brush size={13} /> Dodge (éclaircir)</> }, { value: 'burn', label: <><Brush size={13} /> Burn (assombrir)</> }]} />
          </div>
          <Slider label="Taille" value={brush} min={4} max={150} step={1} format={(value) => `${value} px`} onChange={setBrush} hint="Micro D&B : la taille du défaut. Macro : la taille d’une pommette." />
          <Slider label="Flux" value={flow} min={0.01} max={0.15} step={0.005} format={(value) => `${Math.round(value * 100)} %`} onChange={setFlow} hint="Travaillez à 2–5 % et repassez plusieurs fois. Alt inverse temporairement le pinceau." />
          <label className="flex items-center justify-between gap-3 text-[13px] text-soft"><span className="flex items-center gap-2"><Layers size={14} /> Vue d’aide (N&B contrasté)</span><Toggle label="Vue d’aide" checked={helper} onChange={setHelper} /></label>
        </>}

        {tool === 'comparer' && <Slider label="Séparation avant / après" value={split} min={0} max={1} step={0.01} format={(value) => `${Math.round(value * 100)} %`} onChange={setSplit} hint="À gauche l’original, à droite votre retouche." />}
        {tool === 'comparer' && !edited && <p className="rounded-xl border border-accent/40 bg-accent/[0.08] px-3 py-2.5 text-[12px] leading-relaxed text-soft"><b className="text-ink">Les deux côtés sont identiques :</b> vous n’avez encore rien retouché dans le labo. L’avant / après compare l’original avec <b className="text-ink">votre</b> retouche (fréquences, correcteur, dodge & burn). Faites d’abord une retouche, puis revenez ici.</p>}

        <div className="rounded-xl bg-well px-3 py-2.5 text-[12px] leading-relaxed text-mute"><Columns2 size={13} className="mr-1 inline" /> Les réglages se cumulent : fréquences, corrections et dodge & burn forment une seule retouche, que vous comparez puis exportez.</div>
      </aside>
    </div>
  </div>
}
