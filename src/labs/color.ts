/**
 * Moteur du labo couleur : correction primaire (balance, exposition, contraste, roues
 * lift/gamma/gain, saturation), secondaire (TSL par couleur), encodage Log + LUT Rec.709,
 * et scopes (forme d'onde, parade RVB, vectorscope, histogramme).
 * Les valeurs sont en sRVB 0–1 ; balance et exposition sont appliquées en lumière linéaire.
 */

export interface Wheel { hue: number; amount: number; luma: number }

export interface Grade {
  temperature: number
  tint: number
  exposure: number
  contrast: number
  pivot: number
  lift: Wheel
  gamma: Wheel
  gain: Wheel
  saturation: number
  /** TSL par couleur : décalage de teinte (°), saturation (×), luminance (±). */
  hsl: Record<HslBand, { hue: number; sat: number; lum: number }>
  /** L'image source est encodée en Log (plate) ; `lut` applique la conversion vers Rec.709. */
  lut: boolean
}

export const HSL_BANDS = ['rouge', 'orange', 'jaune', 'vert', 'aqua', 'bleu', 'violet', 'magenta'] as const
export type HslBand = typeof HSL_BANDS[number]
export const HSL_CENTERS: Record<HslBand, number> = { rouge: 0, orange: 30, jaune: 60, vert: 120, aqua: 180, bleu: 220, violet: 270, magenta: 320 }

export function neutralGrade(): Grade {
  const band = { hue: 0, sat: 1, lum: 0 }
  return {
    temperature: 0, tint: 0, exposure: 0, contrast: 1, pivot: 0.435,
    lift: { hue: 0, amount: 0, luma: 0 }, gamma: { hue: 0, amount: 0, luma: 0 }, gain: { hue: 0, amount: 0, luma: 0 },
    saturation: 1,
    hsl: Object.fromEntries(HSL_BANDS.map((name) => [name, { ...band }])) as Grade['hsl'],
    lut: false,
  }
}

/* ------------------------------------------------------------------ Conversions */

export const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
export const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.max(0, v) ** (1 / 2.4) - 0.055)
export const luma709 = (r: number, g: number, b: number) => 0.2126 * r + 0.7152 * g + 0.0722 * b

/**
 * Courbe Log « plate » simplifiée, calée sur des repères de type S-Log3 : noir ≈ 9 %, gris moyen
 * (18 %) ≈ 41 %, blanc diffus ≈ 60 %. Elle écrase le contraste pour garder la latitude.
 */
const LOG_A = 0.595
const LOG_B = 0.076
const LOG_C = 0.01
export function encodeLog(linear: number) {
  return Math.max(0, Math.min(1, LOG_A + LOG_B * Math.log2(Math.max(0, linear) + LOG_C)))
}
export function decodeLog(log: number) {
  return Math.max(0, 2 ** ((log - LOG_A) / LOG_B) - LOG_C)
}

/** Décalage de couleur d'une roue : vecteur RVB de somme nulle orienté vers `hue`. */
export function wheelVector(wheel: Wheel): [number, number, number] {
  const h = (wheel.hue * Math.PI) / 180
  const r = Math.cos(h)
  const g = Math.cos(h - (2 * Math.PI) / 3)
  const b = Math.cos(h + (2 * Math.PI) / 3)
  return [r * wheel.amount, g * wheel.amount, b * wheel.amount]
}

/* ------------------------------------------------------------------ Application d'un étalonnage */

export interface Pixels { width: number; height: number; data: Float32Array }

/** Prépare les constantes d'un étalonnage une fois pour toute l'image. */
function prepare(grade: Grade) {
  // Température : + = plus chaud (rouge +, bleu −) ; teinte : + = magenta, − = vert. Gains en linéaire.
  const t = grade.temperature / 100
  const m = grade.tint / 100
  const wb: [number, number, number] = [1 + 0.3 * t + 0.1 * m, 1 - 0.2 * m, 1 - 0.3 * t + 0.1 * m]
  const exposure = 2 ** grade.exposure
  const lift = wheelVector(grade.lift).map((v) => v * 0.15 + grade.lift.luma * 0.15)
  const gamma = wheelVector(grade.gamma).map((v) => 1 + v * 0.4 + grade.gamma.luma * 0.4)
  const gain = wheelVector(grade.gain).map((v) => 1 + v * 0.4 + grade.gain.luma * 0.5)
  const hslActive = HSL_BANDS.some((band) => grade.hsl[band].hue !== 0 || grade.hsl[band].sat !== 1 || grade.hsl[band].lum !== 0)
  return { wb, exposure, lift, gamma, gain, hslActive }
}

export function gradePixel(r: number, g: number, b: number, grade: Grade, prepared = prepare(grade)): [number, number, number] {
  // 1. Entrée : Log → linéaire (si LUT), sinon sRVB → linéaire.
  let lr: number, lg: number, lb: number
  if (grade.lut) { lr = decodeLog(r); lg = decodeLog(g); lb = decodeLog(b) } else { lr = toLinear(r); lg = toLinear(g); lb = toLinear(b) }
  // 2. Balance des blancs et exposition (linéaire).
  lr *= prepared.wb[0] * prepared.exposure
  lg *= prepared.wb[1] * prepared.exposure
  lb *= prepared.wb[2] * prepared.exposure
  // 3. Retour en gamma pour les réglages créatifs (comme dans Resolve).
  let rgb: [number, number, number] = [toGamma(lr), toGamma(lg), toGamma(lb)]
  // 4. Contraste autour du pivot.
  rgb = rgb.map((v) => grade.pivot + (v - grade.pivot) * grade.contrast) as [number, number, number]
  // 5. Lift / gamma / gain.
  rgb = rgb.map((v, i) => {
    const lifted = v + prepared.lift[i] * (1 - Math.max(0, Math.min(1, v)))
    const gained = lifted * prepared.gain[i]
    return Math.sign(gained) * Math.abs(gained) ** (1 / Math.max(0.2, prepared.gamma[i]))
  }) as [number, number, number]
  // 6. Saturation globale (luminance conservée).
  const y = luma709(rgb[0], rgb[1], rgb[2])
  rgb = rgb.map((v) => y + (v - y) * grade.saturation) as [number, number, number]
  // 7. TSL par couleur.
  if (prepared.hslActive) {
    rgb = hslAdjust(Math.max(0, Math.min(1, rgb[0])), Math.max(0, Math.min(1, rgb[1])), Math.max(0, Math.min(1, rgb[2])), grade)
  }
  return [Math.max(0, Math.min(1, rgb[0])), Math.max(0, Math.min(1, rgb[1])), Math.max(0, Math.min(1, rgb[2]))]
}

/** Table sRVB → linéaire (4096 pas) : évite un calcul de puissance par canal et par pixel. */
const LINEAR_TABLE = Float32Array.from({ length: 4097 }, (_, index) => toLinear(index / 4096))
/** Table linéaire (0…4) → sRVB. */
const GAMMA_TABLE = Float32Array.from({ length: 8193 }, (_, index) => toGamma((index / 8192) * 4))
const gammaLookup = (value: number) => (value <= 0 ? value * 12.92 : value >= 4 ? toGamma(value) : GAMMA_TABLE[(value * 2048 + 0.5) | 0])

/** Version rapide de gradePixel pour toute l'image (aucune allocation par pixel). */
export function applyGrade(source: Pixels, grade: Grade): Pixels {
  const { wb, exposure, lift, gamma, gain, hslActive } = prepare(grade)
  const data = source.data
  const out = new Float32Array(data.length)
  const wr = wb[0] * exposure
  const wg = wb[1] * exposure
  const wbGain = wb[2] * exposure
  const { contrast, pivot, saturation, lut } = grade
  const g0 = 1 / Math.max(0.2, gamma[0])
  const g1 = 1 / Math.max(0.2, gamma[1])
  const g2 = 1 / Math.max(0.2, gamma[2])
  const gammaNeutral = g0 === 1 && g1 === 1 && g2 === 1
  for (let i = 0; i < data.length; i += 3) {
    let r = data[i]
    let g = data[i + 1]
    let b = data[i + 2]
    if (lut) { r = decodeLog(r); g = decodeLog(g); b = decodeLog(b) } else { r = LINEAR_TABLE[(r * 4096 + 0.5) | 0]; g = LINEAR_TABLE[(g * 4096 + 0.5) | 0]; b = LINEAR_TABLE[(b * 4096 + 0.5) | 0] }
    r = gammaLookup(r * wr)
    g = gammaLookup(g * wg)
    b = gammaLookup(b * wbGain)
    r = pivot + (r - pivot) * contrast
    g = pivot + (g - pivot) * contrast
    b = pivot + (b - pivot) * contrast
    r = (r + lift[0] * (1 - (r < 0 ? 0 : r > 1 ? 1 : r))) * gain[0]
    g = (g + lift[1] * (1 - (g < 0 ? 0 : g > 1 ? 1 : g))) * gain[1]
    b = (b + lift[2] * (1 - (b < 0 ? 0 : b > 1 ? 1 : b))) * gain[2]
    if (!gammaNeutral) {
      r = r < 0 ? -((-r) ** g0) : r ** g0
      g = g < 0 ? -((-g) ** g1) : g ** g1
      b = b < 0 ? -((-b) ** g2) : b ** g2
    }
    if (saturation !== 1) {
      const y = 0.2126 * r + 0.7152 * g + 0.0722 * b
      r = y + (r - y) * saturation
      g = y + (g - y) * saturation
      b = y + (b - y) * saturation
    }
    if (hslActive) {
      const converted = hslAdjust(r < 0 ? 0 : r > 1 ? 1 : r, g < 0 ? 0 : g > 1 ? 1 : g, b < 0 ? 0 : b > 1 ? 1 : b, grade)
      r = converted[0]; g = converted[1]; b = converted[2]
    }
    out[i] = r < 0 ? 0 : r > 1 ? 1 : r
    out[i + 1] = g < 0 ? 0 : g > 1 ? 1 : g
    out[i + 2] = b < 0 ? 0 : b > 1 ? 1 : b
  }
  return { width: source.width, height: source.height, data: out }
}

const bandCenters = HSL_BANDS.map((band) => HSL_CENTERS[band])
// Résultat de hslAdjust, réutilisé d'un pixel à l'autre pour ne rien allouer.
const scratch: [number, number, number] = [0, 0, 0]

/** TSL par couleur d'un pixel. Le tableau renvoyé est partagé : lisez-le avant l'appel suivant. */
function hslAdjust(r: number, g: number, b: number, grade: Grade): [number, number, number] {
  const max = r > g ? (r > b ? r : b) : g > b ? g : b
  const min = r < g ? (r < b ? r : b) : g < b ? g : b
  const d = max - min
  let l = (max + min) / 2
  if (d <= 0) { scratch[0] = l; scratch[1] = l; scratch[2] = l; return scratch }
  let s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h = (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60
  let dh = 0; let ds = 0; let dl = 0
  const strength = s * 4 > 1 ? 1 : s * 4
  for (let i = 0; i < bandCenters.length; i++) {
    let distance = Math.abs(h - bandCenters[i]) % 360
    if (distance > 180) distance = 360 - distance
    if (distance >= 35) continue
    const weight = (1 - distance / 35) * strength
    const band = grade.hsl[HSL_BANDS[i]]
    dh += band.hue * weight
    ds += (band.sat - 1) * weight
    dl += band.lum * weight
  }
  h = (h + dh + 360) % 360
  s = s * (1 + ds); s = s < 0 ? 0 : s > 1 ? 1 : s
  l = l + dl * 0.25; l = l < 0 ? 0 : l > 1 ? 1 : l
  // HSL → RVB sans allocation.
  const a = s * (l < 1 - l ? l : 1 - l)
  for (let channel = 0; channel < 3; channel++) {
    const k = ((channel === 0 ? 0 : channel === 1 ? 8 : 4) + h / 30) % 12
    const t = Math.min(k - 3, 9 - k, 1)
    scratch[channel] = l - a * (t < -1 ? -1 : t)
  }
  return scratch
}

/** Fabrique une version « tournée en Log » d'une image normale (pour l'exercice LUT). */
export function toLogFootage(source: Pixels): Pixels {
  const out = new Float32Array(source.data.length)
  for (let i = 0; i < source.data.length; i++) out[i] = encodeLog(toLinear(source.data[i]))
  return { width: source.width, height: source.height, data: out }
}

/** Ajoute une dominante (en linéaire), pour l'exercice de neutralisation. */
export function addCast(source: Pixels, gains: [number, number, number]): Pixels {
  const out = new Float32Array(source.data.length)
  for (let i = 0; i < source.data.length; i++) out[i] = Math.max(0, Math.min(1, toGamma(toLinear(source.data[i]) * gains[i % 3])))
  return { width: source.width, height: source.height, data: out }
}

/* ------------------------------------------------------------------ Mesures */

/** Chrominance BT.709 (Cb, Cr) d'un pixel sRVB. */
export function chroma(r: number, g: number, b: number): [number, number] {
  const y = luma709(r, g, b)
  return [(b - y) / 1.8556, (r - y) / 1.5748]
}

/** Angle (°) d'une couleur sur le vectorscope, mesuré comme Cr/Cb (0° = axe Cb). */
export function vectorAngle(r: number, g: number, b: number) {
  const [cb, cr] = chroma(r, g, b)
  return ((Math.atan2(cr, cb) * 180) / Math.PI + 360) % 360
}

/**
 * Ligne des tons chair (axe I) : 123° sur un vectorscope standard, celle qu'affiche DaVinci Resolve.
 * C'est un repère, pas une valeur exacte. Relevé indicatif sur 7 des 8 portraits Unsplash du labo :
 * 129° à 135° (pixels présélectionnés par teinte, un portrait écarté après coup ; voir docs/REPRISE.md §6).
 */
export const SKIN_LINE = 123
/** Zone de tolérance affichée (degrés), choisie à la main d'après ce relevé : ce n'est pas une norme. */
export const SKIN_ZONE: [number, number] = [115, 140]

export function averageColor(pixels: Pixels): [number, number, number] {
  let r = 0; let g = 0; let b = 0
  const n = pixels.data.length / 3
  for (let i = 0; i < pixels.data.length; i += 3) { r += pixels.data[i]; g += pixels.data[i + 1]; b += pixels.data[i + 2] }
  return [r / n, g / n, b / n]
}

/** Écart de dominante (chroma moyenne) entre deux images. */
export function castDistance(a: Pixels, b: Pixels) {
  const [ar, ag, ab] = averageColor(a)
  const [br, bg, bb] = averageColor(b)
  const [acb, acr] = chroma(ar, ag, ab)
  const [bcb, bcr] = chroma(br, bg, bb)
  return Math.hypot(acb - bcb, acr - bcr)
}

/** Pourcentages de pixels écrêtés et étendue de luminance (1er et 99e centiles). */
export function lumaStats(pixels: Pixels) {
  const histogram = new Uint32Array(256)
  const n = pixels.data.length / 3
  for (let i = 0; i < pixels.data.length; i += 3) histogram[Math.min(255, Math.round(luma709(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]) * 255))]++
  const percentile = (p: number) => { let acc = 0; for (let v = 0; v < 256; v++) { acc += histogram[v]; if (acc >= n * p) return v / 255 } return 1 }
  return { low: percentile(0.01), high: percentile(0.99), clippedHigh: histogram[255] / n, clippedLow: histogram[0] / n }
}

/** Écart d'équilibre des couleurs entre deux images (IL) : rapports rouge/vert et bleu/vert, comme on lit une parade. */
export function balanceDistance(a: Pixels, b: Pixels, region?: (index: number) => boolean) {
  const ratio = (pixels: Pixels): [number, number] => {
    let r = 0; let g = 0; let bl = 0; let n = 0
    for (let i = 0; i < pixels.data.length; i += 3) {
      if (region && !region(i / 3)) continue
      r += toLinear(pixels.data[i]); g += toLinear(pixels.data[i + 1]); bl += toLinear(pixels.data[i + 2]); n++
    }
    const k = Math.max(1, n)
    return [(r / k + 1e-4) / (g / k + 1e-4), (bl / k + 1e-4) / (g / k + 1e-4)]
  }
  const [ar, ab] = ratio(a)
  const [br, bb] = ratio(b)
  return Math.hypot(Math.log2(ar / br), Math.log2(ab / bb))
}
