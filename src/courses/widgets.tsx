import { useState, type ComponentType, type ReactNode } from 'react'
import { APERTURES, depthOfField, formatShutter, kelvinToCss, renderedLightColor, SENSORS, SHUTTERS, type SensorId } from '../lib/photometry'
import { num, Segmented, Slider } from '../studio/ui/controls'

function Frame({ title, children, foot }: { title: string; children: ReactNode; foot?: ReactNode }) {
  return <figure className="rounded-2xl border border-line bg-panel p-5">
    <figcaption className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Simulateur · {title}</figcaption>
    {children}
    {foot && <p className="mt-4 text-[12px] leading-relaxed text-mute">{foot}</p>}
  </figure>
}

function Stat({ label, value, tone }: { label: string; value: ReactNode; tone?: 'good' | 'warn' }) {
  return <div className="rounded-xl bg-well px-3 py-2.5">
    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mute">{label}</div>
    <div className={`font-mono text-[16px] ${tone === 'good' ? 'text-emerald-300' : tone === 'warn' ? 'text-amber-300' : 'text-ink'}`}>{value}</div>
  </div>
}

const stops = (value: number) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${num(Math.abs(value))} IL`

/* ------------------------------------------------------------------ Équivalences d'exposition */

const SHUTTER_VALUES = SHUTTERS.filter((item) => item.value >= 1 / 8000 && item.value <= 1).map((item) => item.value)
const ISO_VALUES = [100, 200, 400, 800, 1600, 3200, 6400, 12800]

function ExposureEquivalence() {
  const [aperture, setAperture] = useState(5.6)
  const [shutter, setShutter] = useState(1 / 125)
  const [iso, setIso] = useState(100)
  // Scène de référence : f/5,6 · 1/125 · ISO 100.
  const ev = Math.log2((aperture * aperture) / shutter) - Math.log2(iso / 100)
  const reference = Math.log2((5.6 * 5.6) / (1 / 125))
  const offset = reference - ev
  const apertureIndex = APERTURES.findIndex((value) => Math.abs(value - aperture) < 0.01)
  const shutterIndex = SHUTTER_VALUES.findIndex((value) => Math.abs(value - shutter) / shutter < 0.01)
  const isoIndex = ISO_VALUES.indexOf(iso)
  return <Frame title="Une seule quantité de lumière" foot="La scène de référence est juste à f/5,6 · 1/125 s · ISO 100. Fermez d’un diaphragme puis rallongez la vitesse d’un cran : l’exposition ne bouge pas, mais le flou et la netteté changent.">
    <div className="grid gap-4 sm:grid-cols-3">
      <Slider label="Ouverture" value={Math.max(0, apertureIndex)} min={0} max={APERTURES.length - 1} step={1} format={() => `f/${num(aperture)}`} onChange={(index) => setAperture(APERTURES[index])} />
      <Slider label="Vitesse" value={Math.max(0, shutterIndex)} min={0} max={SHUTTER_VALUES.length - 1} step={1} format={() => formatShutter(shutter)} onChange={(index) => setShutter(SHUTTER_VALUES[index])} />
      <Slider label="ISO" value={Math.max(0, isoIndex)} min={0} max={ISO_VALUES.length - 1} step={1} format={() => String(iso)} onChange={(index) => setIso(ISO_VALUES[index])} />
    </div>
    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      <Stat label="Exposition" value={Math.abs(offset) < 0.2 ? 'juste' : stops(offset)} tone={Math.abs(offset) < 0.2 ? 'good' : 'warn'} />
      <Stat label="Profondeur de champ" value={aperture <= 2.8 ? 'très courte' : aperture <= 5.6 ? 'moyenne' : aperture <= 11 ? 'grande' : 'maximale'} />
      <Stat label="Flou de bougé" value={shutter >= 1 / 30 ? 'risqué' : shutter >= 1 / 125 ? 'sujet immobile' : 'mouvement figé'} tone={shutter >= 1 / 30 ? 'warn' : undefined} />
      <Stat label="Bruit" value={iso <= 400 ? 'invisible' : iso <= 1600 ? 'léger' : iso <= 6400 ? 'visible' : 'fort'} tone={iso > 1600 ? 'warn' : undefined} />
    </div>
    <div className="mt-4 h-3 overflow-hidden rounded-full bg-well">
      <div className="h-full rounded-full transition-all" style={{ width: `${Math.max(2, Math.min(100, 50 + offset * 12))}%`, background: Math.abs(offset) < 0.2 ? '#6ee7b7' : '#fbbf24' }} />
    </div>
  </Frame>
}

/* ------------------------------------------------------------------ Carré inverse */

function InverseSquare() {
  const [distance, setDistance] = useState(2)
  const relative = 1 / (distance * distance)
  const ev = Math.log2(relative)
  return <Frame title="La loi du carré inverse" foot="Valeurs relatives à une source placée à 1 m. Doubler la distance coûte toujours 2 IL, quelle que soit la source.">
    <Slider label="Distance source → sujet" value={distance} min={0.5} max={6} step={0.05} format={(value) => `${num(value, 2)} m`} onChange={setDistance} />
    <div className="mt-4 grid grid-cols-3 gap-2">
      <Stat label="Lumière reçue" value={`${relative >= 1 ? num(relative, 1) : num(relative * 100, relative < 0.1 ? 1 : 0)}${relative >= 1 ? ' ×' : ' %'}`} />
      <Stat label="Par rapport à 1 m" value={stops(ev)} tone={ev < -3 ? 'warn' : undefined} />
      <Stat label="Pour compenser" value={ev < 0 ? `+${num(-ev)} IL de puissance` : `${num(ev)} IL à retirer`} />
    </div>
    <svg viewBox="0 0 600 120" className="mt-4 w-full" role="img" aria-label="Schéma de la lumière qui s’étale avec la distance">
      <circle cx="30" cy="60" r="12" fill="#f5b544" />
      {[1, 2, 3, 4, 5, 6].map((meter) => <g key={meter}><line x1={30 + meter * 90} x2={30 + meter * 90} y1={60 - meter * 9} y2={60 + meter * 9} stroke="#3a3d42" strokeWidth="2" /><text x={30 + meter * 90} y={112} fill="#7d7a73" fontSize="11" textAnchor="middle">{meter} m</text></g>)}
      <path d={`M30 60 L${30 + distance * 90} ${60 - distance * 9} L${30 + distance * 90} ${60 + distance * 9} Z`} fill="#f5b544" opacity={0.12 + relative * 0.3} />
      <rect x={26 + distance * 90} y={60 - distance * 9} width="8" height={distance * 18} rx="2" fill="#f3f1ec" opacity={Math.min(1, 0.25 + relative)} />
    </svg>
  </Frame>
}

/* ------------------------------------------------------------------ Ratio d'éclairage */

function Ratio() {
  const [below, setBelow] = useState(1)
  const ratio = 2 ** below
  const shadow = Math.round(100 / ratio)
  const character = below < 0.6 ? 'plat, très doux' : below < 1.5 ? 'doux, commercial' : below < 2.5 ? 'sculpté, éditorial' : below < 3.5 ? 'dramatique' : 'low-key, mystérieux'
  const shade = Math.round(40 + (shadow / 100) * 180)
  return <Frame title="Le ratio principale / débouchage" foot="Le ratio se lit sur le visage : la joue côté débouchage reçoit seulement la lumière du débouchage, la joue côté principale reçoit les deux. Sur le posemètre, on mesure chaque source séparément.">
    <Slider label="Débouchage sous la principale" value={below} min={0} max={4} step={0.1} format={(value) => stops(-value)} onChange={setBelow} />
    <div className="mt-4 grid items-center gap-4 sm:grid-cols-[180px_1fr]">
      <svg viewBox="0 0 160 190" className="mx-auto w-40" role="img" aria-label="Visage éclairé selon le ratio">
        <defs><linearGradient id="face" x1="0" x2="1"><stop offset="0" stopColor="#e7b893" /><stop offset="0.45" stopColor="#d9a47f" /><stop offset="0.62" stopColor={`rgb(${shade},${Math.round(shade * 0.72)},${Math.round(shade * 0.55)})`} /><stop offset="1" stopColor={`rgb(${shade},${Math.round(shade * 0.72)},${Math.round(shade * 0.55)})`} /></linearGradient></defs>
        <ellipse cx="80" cy="95" rx="58" ry="75" fill="url(#face)" />
        <ellipse cx="58" cy="85" rx="9" ry="5" fill="#2a1d16" /><ellipse cx="102" cy="85" rx="9" ry="5" fill="#2a1d16" opacity="0.9" />
        <path d="M80 92 L72 122 L86 122" stroke="#00000033" strokeWidth="3" fill="none" />
        <path d="M64 142 Q80 150 96 142" stroke="#8a4a3a" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Ratio" value={`${num(ratio, ratio < 10 ? 1 : 0)} : 1`} />
        <Stat label="Ombre / lumière" value={`${shadow} %`} />
        <div className="col-span-2"><Stat label="Caractère" value={character} /></div>
      </div>
    </div>
  </Frame>
}

/* ------------------------------------------------------------------ Balance des blancs */

function WhiteBalance() {
  const [source, setSource] = useState(3200)
  const [camera, setCamera] = useState(5600)
  const [r, g, b] = renderedLightColor(source, camera)
  const css = `rgb(${Math.round(r * 255)} ${Math.round(g * 255)} ${Math.round(b * 255)})`
  const verdict = Math.abs(source - camera) < 300 ? 'neutre' : source < camera ? 'orangée (plus chaude que le réglage)' : 'bleutée (plus froide que le réglage)'
  return <Frame title="Balance des blancs" foot="La balance des blancs ne « corrige » pas la lumière : elle dit à l’appareil quelle couleur doit devenir blanche. Une source plus chaude que le réglage sort orangée, plus froide sort bleutée.">
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-2"><Slider label="Couleur de la source" value={source} min={2700} max={7500} step={100} format={(value) => `${value} K`} onChange={setSource} /><div className="h-2 rounded-full" style={{ background: kelvinToCss(source) }} /></div>
      <div className="grid gap-2"><Slider label="Réglage de l’appareil" value={camera} min={2700} max={7500} step={100} format={(value) => `${value} K`} onChange={setCamera} /><div className="h-2 rounded-full" style={{ background: kelvinToCss(camera) }} /></div>
    </div>
    <div className="mt-4 flex items-center gap-4">
      <div className="h-20 w-20 shrink-0 rounded-2xl border border-white/10" style={{ background: css }} />
      <div><div className="text-[13px] text-soft">Une feuille blanche éclairée par cette source sortira…</div><div className="text-[16px] font-semibold text-ink">{verdict}</div></div>
    </div>
  </Frame>
}

/* ------------------------------------------------------------------ Taille apparente */

function ApparentSize() {
  const [size, setSize] = useState(1)
  const [distance, setDistance] = useState(1.5)
  const angle = (2 * Math.atan(size / 2 / distance) * 180) / Math.PI
  const softness = angle > 40 ? 'très douce' : angle > 25 ? 'douce' : angle > 12 ? 'intermédiaire' : angle > 5 ? 'dure' : 'très dure'
  const penumbra = Math.min(70, angle * 1.4)
  return <Frame title="Dure ou douce : la taille apparente" foot="La douceur dépend de l’angle sous lequel le sujet « voit » la source. Une octabox de 1,3 m à 4 m éclaire presque aussi dur qu’un petit réflecteur ; la même à 80 cm enveloppe le visage.">
    <div className="grid gap-4 sm:grid-cols-2">
      <Slider label="Taille de la source" value={size} min={0.1} max={2} step={0.05} format={(value) => `${num(value, 2)} m`} onChange={setSize} />
      <Slider label="Distance au sujet" value={distance} min={0.4} max={5} step={0.05} format={(value) => `${num(value, 2)} m`} onChange={setDistance} />
    </div>
    <div className="mt-4 grid items-center gap-4 sm:grid-cols-[1fr_200px]">
      <svg viewBox="0 0 300 120" className="w-full" role="img" aria-label="Bord d’ombre d’une sphère selon la taille de la source">
        <defs><linearGradient id="edge" x1="0" x2="1"><stop offset={`${50 - penumbra / 2}%`} stopColor="#d9d6cf" /><stop offset={`${50 + penumbra / 2}%`} stopColor="#2b2c2e" /></linearGradient></defs>
        <rect x="10" y="10" width="280" height="100" rx="12" fill="url(#edge)" />
        <text x="20" y="102" fill="#00000088" fontSize="11">lumière</text><text x="242" y="102" fill="#ffffff66" fontSize="11">ombre</text>
      </svg>
      <div className="grid gap-2"><Stat label="Angle vu du sujet" value={`${Math.round(angle)}°`} /><Stat label="Lumière" value={softness} /></div>
    </div>
  </Frame>
}

/* ------------------------------------------------------------------ Profondeur de champ */

function DepthOfField() {
  const [focal, setFocal] = useState(85)
  const [aperture, setAperture] = useState(2.8)
  const [distance, setDistance] = useState(2)
  const [sensor, setSensor] = useState<SensorId>('full-frame')
  const dof = depthOfField(focal, aperture, distance, SENSORS[sensor].coc)
  const total = dof.far === Infinity ? Infinity : dof.total
  const format = (value: number) => (value === Infinity ? '∞' : value < 1 ? `${Math.round(value * 100)} cm` : `${num(value, 2)} m`)
  return <Frame title="Profondeur de champ" foot="Quatre facteurs réduisent la zone nette : ouvrir le diaphragme, s’approcher, allonger la focale, et — à cadrage égal — utiliser un plus grand capteur.">
    <div className="grid gap-4 sm:grid-cols-3">
      <Slider label="Focale" value={focal} min={16} max={200} step={1} format={(value) => `${value} mm`} onChange={setFocal} />
      <Slider label="Ouverture" value={aperture} min={1.4} max={22} step={0.1} format={(value) => `f/${num(value)}`} onChange={setAperture} />
      <Slider label="Distance de mise au point" value={distance} min={0.3} max={10} step={0.05} format={(value) => `${num(value, 2)} m`} onChange={setDistance} />
    </div>
    <div className="mt-3"><Segmented size="sm" value={sensor} onChange={setSensor} options={(['full-frame', 'aps-c', 'm43'] as SensorId[]).map((id) => ({ value: id, label: SENSORS[id].label }))} /></div>
    <div className="mt-4 grid grid-cols-3 gap-2">
      <Stat label="Net à partir de" value={format(dof.near)} />
      <Stat label="Net jusqu’à" value={format(dof.far)} />
      <Stat label="Zone nette" value={format(total)} tone={total < 0.1 ? 'warn' : undefined} />
    </div>
  </Frame>
}

export const WIDGETS: Record<string, ComponentType> = {
  equivalences: ExposureEquivalence,
  'carre-inverse': InverseSquare,
  ratio: Ratio,
  'balance-blancs': WhiteBalance,
  'taille-apparente': ApparentSize,
  profondeur: DepthOfField,
}
