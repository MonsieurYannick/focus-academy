/**
 * Photométrie du studio.
 *
 * Toutes les sources sont des sources ponctuelles orientées vers le sujet : l'éclairement suit
 * la loi du carré inverse (E = I / d²), exactement comme les SpotLight Three.js (decay = 2).
 * Le même calcul pilote le posemètre et l'exposition du rendu photo : ce que l'élève lit sur
 * le posemètre correspond à ce qu'il voit à l'image.
 */

export type Vec3 = [number, number, number]

export type ModifierId =
  | 'reflector' | 'bare' | 'softbox' | 'octabox' | 'stripbox' | 'beauty-dish' | 'umbrella' | 'snoot' | 'fresnel' | 'panel' | 'window'

export interface ModifierSpec {
  label: string
  short: string
  /**
   * Rendement dans l'axe relatif au réflecteur standard (≈ 50°) avec lequel les constructeurs
   * donnent le nombre guide. Une boîte à lumière perd 2 à 3 IL par rapport au réflecteur nu.
   */
  efficiency: number
  /** Angle total du faisceau (degrés). */
  beamDeg: number
  /** Adoucissement du bord du faisceau, 0–1. */
  penumbra: number
  /** Taille par défaut de la surface émettrice (m). */
  defaultSize: number
  minSize: number
  maxSize: number
  /** Source diffuse : la taille apparente adoucit les ombres. */
  diffuse: boolean
  description: string
}

export const MODIFIERS: Record<ModifierId, ModifierSpec> = {
  reflector: { label: 'Réflecteur standard', short: 'RF', efficiency: 1, beamDeg: 50, penumbra: 0.3, defaultSize: 0.2, minSize: 0.18, maxSize: 0.3, diffuse: false, description: 'Bol métallique nu : lumière dure, ombres nettes, toute la puissance dans l’axe.' },
  bare: { label: 'Tête nue (zoom)', short: 'NU', efficiency: 1, beamDeg: 60, penumbra: 0.25, defaultSize: 0.07, minSize: 0.05, maxSize: 0.08, diffuse: false, description: 'Flash cobra sans modificateur : petite source très dure.' },
  softbox: { label: 'Softbox', short: 'SB', efficiency: 0.15, beamDeg: 90, penumbra: 0.9, defaultSize: 0.9, minSize: 0.5, maxSize: 1.5, diffuse: true, description: 'Boîte à lumière rectangulaire : lumière douce et directionnelle, reflets rectangulaires dans les yeux. Perd ≈ 2,7 IL par rapport au réflecteur.' },
  octabox: { label: 'Octabox', short: 'OB', efficiency: 0.13, beamDeg: 100, penumbra: 0.95, defaultSize: 1.3, minSize: 0.9, maxSize: 2, diffuse: true, description: 'Grande source octogonale très enveloppante, reflets ronds dans les yeux.' },
  stripbox: { label: 'Stripbox', short: 'ST', efficiency: 0.08, beamDeg: 70, penumbra: 0.85, defaultSize: 0.35, minSize: 0.2, maxSize: 0.5, diffuse: true, description: 'Boîte étroite et haute : contre-jours, liserés et longs reflets sur les flacons et les bouteilles.' },
  'beauty-dish': { label: 'Beauty dish', short: 'BD', efficiency: 0.45, beamDeg: 60, penumbra: 0.55, defaultSize: 0.55, minSize: 0.4, maxSize: 0.7, diffuse: false, description: 'Réflecteur large à déflecteur central : contrasté mais flatteur, typique de la beauté.' },
  umbrella: { label: 'Parapluie diffusant', short: 'PA', efficiency: 0.22, beamDeg: 120, penumbra: 1, defaultSize: 1, minSize: 0.8, maxSize: 1.8, diffuse: true, description: 'Parapluie translucide : la lumière douce la moins chère, mais difficile à contrôler.' },
  snoot: { label: 'Snoot', short: 'SN', efficiency: 0.5, beamDeg: 14, penumbra: 0.25, defaultSize: 0.08, minSize: 0.06, maxSize: 0.1, diffuse: false, description: 'Tube qui concentre un petit faisceau : tache de lumière précise sur le fond ou les cheveux.' },
  fresnel: { label: 'Lentille de Fresnel', short: 'FR', efficiency: 1.6, beamDeg: 30, penumbra: 0.4, defaultSize: 0.15, minSize: 0.1, maxSize: 0.25, diffuse: false, description: 'Projecteur à lentille : faisceau réglable aux bords propres, la lumière « cinéma ».' },
  panel: { label: 'Panneau LED', short: 'PN', efficiency: 1, beamDeg: 110, penumbra: 1, defaultSize: 0.35, minSize: 0.3, maxSize: 0.6, diffuse: true, description: 'Panneau de LED : source assez douce, pratique et légère, sans modificateur.' },
  window: { label: 'Fenêtre', short: 'FE', efficiency: 1, beamDeg: 160, penumbra: 1, defaultSize: 1.4, minSize: 0.8, maxSize: 2.2, diffuse: true, description: 'Lumière du jour entrant par une fenêtre : immense source douce, gratuite et changeante.' },
}

/** Éclairement × exposition donnant une exposition « correcte » (gris moyen). */
export const EXPOSURE_TARGET = 2.5
/** Éclairement apporté par la lumière ambiante à 100 % (murs, lampes pilotes). */
export const AMBIENT_FULL = 60
export const FLASH_SYNC = 1 / 250

export function distance(a: Vec3, b: Vec3) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}

export function inverseSquare(intensity: number, meters: number) {
  const d = Math.max(0.25, meters)
  return intensity / (d * d)
}

/**
 * Pondération d'un posemètre à calotte : la calotte est orientée vers l'appareil.
 * Une source frontale compte entièrement, un contre-jour presque pas.
 */
export function domeWeight(source: Vec3, point: Vec3, toward: Vec3) {
  const a = [source[0] - point[0], source[1] - point[1], source[2] - point[2]]
  const b = [toward[0] - point[0], toward[1] - point[1], toward[2] - point[2]]
  const la = Math.hypot(a[0], a[1], a[2])
  const lb = Math.hypot(b[0], b[1], b[2])
  if (!la || !lb) return 1
  const cos = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb)
  return Math.max(0, Math.min(1, (1 + cos) / 2))
}

export type CaptureMode = 'photo' | 'video'

export interface Exposure {
  mode: CaptureMode
  aperture: number
  shutter: number
  iso: number
  ndStops: number
}

/**
 * Facteur de temps de pose relatif à 1/125 s.
 * Photo = flashs : sous la vitesse de synchro, le temps de pose n'agit pas sur l'éclair.
 * Vidéo = lumière continue : le temps de pose agit directement.
 */
export function shutterFactor(exposure: Exposure) {
  return exposure.mode === 'photo' ? 1 : exposure.shutter * 125
}

/** Fraction de l'image exposée par l'éclair au-delà de la vitesse de synchro (rideau visible). */
export function syncCoverage(exposure: Exposure) {
  if (exposure.mode !== 'photo' || exposure.shutter >= FLASH_SYNC) return 1
  return Math.max(0.15, exposure.shutter / FLASH_SYNC)
}

/** Multiplicateur appliqué à l'éclairement de la scène pour obtenir l'image. */
export function exposureFactor(exposure: Exposure) {
  return (exposure.iso / 100) * shutterFactor(exposure) * 2 ** -exposure.ndStops / (exposure.aperture * exposure.aperture)
}

/** Écart à l'exposition correcte en IL. 0 = juste, + = surexposé. */
export function exposureOffset(illuminance: number, exposure: Exposure) {
  if (illuminance <= 0) return -Infinity
  return Math.log2((illuminance * exposureFactor(exposure)) / EXPOSURE_TARGET)
}

/** Ouverture indiquée par le posemètre pour les autres réglages donnés. */
export function meteredAperture(illuminance: number, exposure: Omit<Exposure, 'aperture'>) {
  return Math.sqrt(Math.max(0, illuminance) * exposureFactor({ ...exposure, aperture: 1 }) / EXPOSURE_TARGET)
}

/** Ouvertures au tiers de diaphragme, comme sur un boîtier. */
export const APERTURES = [1.2, 1.4, 1.5, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16, 18, 20, 22, 25, 29, 32]
export const SHUTTERS: { value: number; label: string }[] = [
  { value: 1 / 32000, label: '1/32000' }, { value: 1 / 16000, label: '1/16000' }, { value: 1 / 8000, label: '1/8000' }, { value: 1 / 4000, label: '1/4000' }, { value: 1 / 2000, label: '1/2000' },
  { value: 1 / 1000, label: '1/1000' }, { value: 1 / 500, label: '1/500' }, { value: 1 / 250, label: '1/250' },
  { value: 1 / 200, label: '1/200' }, { value: 1 / 160, label: '1/160' }, { value: 1 / 125, label: '1/125' },
  { value: 1 / 60, label: '1/60' }, { value: 1 / 30, label: '1/30' }, { value: 1 / 15, label: '1/15' },
  { value: 1 / 8, label: '1/8' }, { value: 1 / 4, label: '1/4' }, { value: 1 / 2, label: '1/2' }, { value: 1, label: '1"' },
]
export const ISOS = [64, 80, 100, 125, 160, 200, 400, 800, 1600, 3200, 6400, 12800, 25600, 51200, 102400]

const FULL_STOPS_THIRDS = [1, 1.1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16, 18, 20, 22, 25, 29, 32, 36, 40, 45, 51, 57, 64]

export function formatAperture(value: number) {
  if (!Number.isFinite(value) || value <= 0) return '—'
  if (value < 1) return '< f/1'
  if (value > 64) return '> f/64'
  const nearest = FULL_STOPS_THIRDS.reduce((best, item) => (Math.abs(Math.log2(item / value)) < Math.abs(Math.log2(best / value)) ? item : best))
  return `f/${nearest}`
}

export function formatStops(stops: number, digits = 1) {
  if (!Number.isFinite(stops)) return stops > 0 ? '+∞' : '−∞'
  const rounded = Number(stops.toFixed(digits))
  if (rounded === 0) return '0'
  return `${rounded > 0 ? '+' : '−'}${Math.abs(rounded).toFixed(digits).replace('.', ',')}`
}

export function formatShutter(seconds: number) {
  const known = SHUTTERS.find((item) => Math.abs(item.value - seconds) / seconds < 0.01)
  if (known) return known.label
  return seconds >= 1 ? `${seconds.toFixed(1)}"` : `1/${Math.round(1 / seconds)}`
}

export const SENSORS = {
  'medium-format': { label: 'Moyen format', width: 43.8, height: 32.9, coc: 0.04 },
  'large-format': { label: 'Grand format cinéma', width: 36.7, height: 25.5, coc: 0.03 },
  'full-frame': { label: 'Plein format', width: 36, height: 24, coc: 0.03 },
  'super-35': { label: 'Super 35', width: 23.1, height: 13, coc: 0.02 },
  'aps-c': { label: 'APS-C', width: 23.5, height: 15.6, coc: 0.02 },
  'm43': { label: 'Micro 4/3', width: 17.3, height: 13, coc: 0.015 },
} as const
export type SensorId = keyof typeof SENSORS

/** Profondeur de champ : limites proche et lointaine de netteté (m). */
export function depthOfField(focalMm: number, aperture: number, focusM: number, cocMm: number) {
  const f = focalMm / 1000
  const c = cocMm / 1000
  const hyperfocal = (f * f) / (aperture * c) + f
  const near = (hyperfocal * focusM) / (hyperfocal + (focusM - f))
  const farDen = hyperfocal - (focusM - f)
  const far = farDen <= 0 ? Infinity : (hyperfocal * focusM) / farDen
  return { near, far, total: far - near, hyperfocal }
}

/** Champ de vision vertical (degrés). */
export function verticalFov(focalMm: number, frameHeightMm: number) {
  return (2 * Math.atan(frameHeightMm / (2 * focalMm)) * 180) / Math.PI
}

/** Couleur d'une source selon sa température (approximation de Tanner Helland), RVB 0–1. */
export function kelvinToRgb(kelvin: number): [number, number, number] {
  const t = Math.max(1000, Math.min(40000, kelvin)) / 100
  let r: number
  let g: number
  let b: number
  if (t <= 66) {
    r = 255
    g = 99.4708025861 * Math.log(t) - 161.1195681661
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592)
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492)
    b = 255
  }
  const c = (v: number) => Math.max(0, Math.min(255, v)) / 255
  return [c(r), c(g), c(b)]
}

export function kelvinToCss(kelvin: number) {
  const [r, g, b] = kelvinToRgb(kelvin)
  return `rgb(${Math.round(r * 255)} ${Math.round(g * 255)} ${Math.round(b * 255)})`
}

/**
 * Gains de balance des blancs : une source à la température réglée sur l'appareil devient neutre.
 * Le résultat multiplie la couleur de la source (normalisée sur le vert).
 */
export function whiteBalanceGains(cameraKelvin: number): [number, number, number] {
  const [r, g, b] = kelvinToRgb(cameraKelvin)
  return [g / Math.max(r, 0.01), 1, g / Math.max(b, 0.01)]
}

/** Couleur perçue d'une source à `lightKelvin` photographiée avec la balance `cameraKelvin`. */
export function renderedLightColor(lightKelvin: number, cameraKelvin: number): [number, number, number] {
  const [r, g, b] = kelvinToRgb(lightKelvin)
  const [gr, gg, gb] = whiteBalanceGains(cameraKelvin)
  const out: [number, number, number] = [r * gr, g * gg, b * gb]
  const max = Math.max(...out)
  return max > 0 ? (out.map((v) => v / max) as [number, number, number]) : out
}
