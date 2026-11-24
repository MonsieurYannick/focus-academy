/**
 * Moteur de retouche du labo : séparation de fréquences, correcteur par fréquence haute,
 * dodge & burn et vues d'aide. Tout est calculé en local, dans le navigateur.
 */

export interface Plane { width: number; height: number; r: Float32Array; g: Float32Array; b: Float32Array }

export function createPlane(width: number, height: number): Plane {
  const size = width * height
  return { width, height, r: new Float32Array(size), g: new Float32Array(size), b: new Float32Array(size) }
}

export function clonePlane(plane: Plane): Plane {
  return { width: plane.width, height: plane.height, r: plane.r.slice(), g: plane.g.slice(), b: plane.b.slice() }
}

export function fromImageData(data: ImageData): Plane {
  const plane = createPlane(data.width, data.height)
  const pixels = data.data
  for (let i = 0, p = 0; i < plane.r.length; i++, p += 4) {
    plane.r[i] = pixels[p] / 255
    plane.g[i] = pixels[p + 1] / 255
    plane.b[i] = pixels[p + 2] / 255
  }
  return plane
}

export function toImageData(plane: Plane, target: ImageData) {
  const pixels = target.data
  for (let i = 0, p = 0; i < plane.r.length; i++, p += 4) {
    pixels[p] = Math.max(0, Math.min(255, plane.r[i] * 255 + 0.5))
    pixels[p + 1] = Math.max(0, Math.min(255, plane.g[i] * 255 + 0.5))
    pixels[p + 2] = Math.max(0, Math.min(255, plane.b[i] * 255 + 0.5))
    pixels[p + 3] = 255
  }
  return target
}

/* ------------------------------------------------------------------ Flou gaussien (3 flous boîte) */

function boxPass(source: Float32Array, target: Float32Array, width: number, height: number, radius: number, horizontal: boolean) {
  const length = horizontal ? width : height
  const lines = horizontal ? height : width
  const stride = horizontal ? 1 : width
  const lineStep = horizontal ? width : 1
  const span = radius * 2 + 1
  for (let line = 0; line < lines; line++) {
    const base = line * lineStep
    let sum = 0
    for (let k = -radius; k <= radius; k++) sum += source[base + Math.min(length - 1, Math.max(0, k)) * stride]
    for (let i = 0; i < length; i++) {
      target[base + i * stride] = sum / span
      const add = Math.min(length - 1, i + radius + 1)
      const remove = Math.max(0, i - radius)
      sum += source[base + add * stride] - source[base + remove * stride]
    }
  }
}

/** Rayons de trois flous boîte successifs approchant un flou gaussien d'écart-type sigma. */
function boxRadii(sigma: number) {
  const ideal = Math.sqrt((12 * sigma * sigma) / 3 + 1)
  let lower = Math.floor(ideal)
  if (lower % 2 === 0) lower--
  const upper = lower + 2
  const m = Math.round((12 * sigma * sigma - 3 * lower * lower - 12 * lower - 9) / (-4 * lower - 4))
  return [0, 1, 2].map((i) => ((i < m ? lower : upper) - 1) / 2)
}

export function blurChannel(channel: Float32Array, width: number, height: number, sigma: number) {
  if (sigma < 0.3) return channel.slice()
  const a = channel.slice()
  const b = new Float32Array(channel.length)
  for (const radius of boxRadii(sigma)) {
    if (radius < 1) continue
    boxPass(a, b, width, height, Math.round(radius), true)
    boxPass(b, a, width, height, Math.round(radius), false)
  }
  return a
}

export function blurPlane(plane: Plane, sigma: number): Plane {
  return { width: plane.width, height: plane.height, r: blurChannel(plane.r, plane.width, plane.height, sigma), g: blurChannel(plane.g, plane.width, plane.height, sigma), b: blurChannel(plane.b, plane.width, plane.height, sigma) }
}

/* ------------------------------------------------------------------ Séparation de fréquences */

/** Basse fréquence = image floutée (tons, couleurs) ; haute fréquence = original − basse (texture). */
export function separate(plane: Plane, radius: number) {
  const low = blurPlane(plane, radius)
  const high = createPlane(plane.width, plane.height)
  for (let i = 0; i < plane.r.length; i++) {
    high.r[i] = plane.r[i] - low.r[i]
    high.g[i] = plane.g[i] - low.g[i]
    high.b[i] = plane.b[i] - low.b[i]
  }
  return { low, high }
}

/** Recompose : basse fréquence + texture × intensité. */
export function compose(low: Plane, high: Plane, texture = 1): Plane {
  const out = createPlane(low.width, low.height)
  for (let i = 0; i < low.r.length; i++) {
    out.r[i] = low.r[i] + high.r[i] * texture
    out.g[i] = low.g[i] + high.g[i] * texture
    out.b[i] = low.b[i] + high.b[i] * texture
  }
  return out
}

/** Mélange linéaire a → b. */
export function mix(a: Plane, b: Plane, amount: number): Plane {
  const out = createPlane(a.width, a.height)
  for (let i = 0; i < a.r.length; i++) {
    out.r[i] = a.r[i] + (b.r[i] - a.r[i]) * amount
    out.g[i] = a.g[i] + (b.g[i] - a.g[i]) * amount
    out.b[i] = a.b[i] + (b.b[i] - a.b[i]) * amount
  }
  return out
}

/** Haute fréquence visible : gris 50 % + détails (comme le calque « texture » de Photoshop). */
export function highPassView(high: Plane, gain = 4): Plane {
  const out = createPlane(high.width, high.height)
  for (let i = 0; i < high.r.length; i++) {
    const value = 0.5 + ((high.r[i] + high.g[i] + high.b[i]) / 3) * gain
    out.r[i] = out.g[i] = out.b[i] = value
  }
  return out
}

/* ------------------------------------------------------------------ Correcteur (fréquence haute) */

function circleWeight(dx: number, dy: number, radius: number) {
  const d = Math.hypot(dx, dy) / radius
  if (d >= 1) return 0
  return d < 0.6 ? 1 : 1 - (d - 0.6) / 0.4
}

/** Énergie de texture d'une zone circulaire (somme des |HF|). */
export function textureEnergy(high: Plane, cx: number, cy: number, radius: number) {
  let sum = 0
  let count = 0
  for (let y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(high.height - 1, Math.ceil(cy + radius)); y++) {
    for (let x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(high.width - 1, Math.ceil(cx + radius)); x++) {
      if (circleWeight(x - cx, y - cy, radius) <= 0) continue
      const i = y * high.width + x
      sum += Math.abs(high.r[i]) + Math.abs(high.g[i]) + Math.abs(high.b[i])
      count++
    }
  }
  return count ? sum / count : 0
}

/**
 * Corrige un défaut en remplaçant seulement la texture (HF) par celle d'une zone voisine saine,
 * choisie automatiquement parmi 8 directions. La couleur et le volume (BF) restent intacts.
 */
export function healSpot(high: Plane, cx: number, cy: number, radius: number) {
  let best: { x: number; y: number; energy: number } | null = null
  const distance = radius * 2.2
  for (let k = 0; k < 8; k++) {
    const angle = (k / 8) * Math.PI * 2
    const x = cx + Math.cos(angle) * distance
    const y = cy + Math.sin(angle) * distance
    if (x - radius < 0 || y - radius < 0 || x + radius >= high.width || y + radius >= high.height) continue
    const energy = textureEnergy(high, x, y, radius)
    // On cherche une texture « normale » : ni vide (fond flou), ni accidentée (autre défaut).
    const reference = textureEnergy(high, cx, cy, radius * 3)
    const score = Math.abs(energy - reference * 0.8)
    if (!best || score < best.energy) best = { x, y, energy: score }
  }
  if (!best) return null
  const ox = best.x - cx
  const oy = best.y - cy
  const copy = { r: high.r.slice(), g: high.g.slice(), b: high.b.slice() }
  for (let y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(high.height - 1, Math.ceil(cy + radius)); y++) {
    for (let x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(high.width - 1, Math.ceil(cx + radius)); x++) {
      const weight = circleWeight(x - cx, y - cy, radius)
      if (weight <= 0) continue
      const sx = Math.round(x + ox)
      const sy = Math.round(y + oy)
      const i = y * high.width + x
      const j = sy * high.width + sx
      high.r[i] = copy.r[i] * (1 - weight) + copy.r[j] * weight
      high.g[i] = copy.g[i] * (1 - weight) + copy.g[j] * weight
      high.b[i] = copy.b[i] * (1 - weight) + copy.b[j] * weight
    }
  }
  return { x: best.x, y: best.y }
}

/* ------------------------------------------------------------------ Dodge & burn */

/** Calque D&B : écart d'exposition en IL par pixel (+ éclaircir, − assombrir). */
export function paintDodgeBurn(layer: Float32Array, width: number, height: number, cx: number, cy: number, radius: number, flow: number) {
  for (let y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(height - 1, Math.ceil(cy + radius)); y++) {
    for (let x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(width - 1, Math.ceil(cx + radius)); x++) {
      const d = Math.hypot(x - cx, y - cy) / radius
      if (d >= 1) continue
      const falloff = 0.5 + 0.5 * Math.cos(d * Math.PI)
      const i = y * width + x
      layer[i] = Math.max(-1.5, Math.min(1.5, layer[i] + flow * falloff))
    }
  }
}

export function applyExposure(plane: Plane, layer: Float32Array): Plane {
  const out = createPlane(plane.width, plane.height)
  for (let i = 0; i < plane.r.length; i++) {
    const factor = 2 ** layer[i]
    out.r[i] = plane.r[i] * factor
    out.g[i] = plane.g[i] * factor
    out.b[i] = plane.b[i] * factor
  }
  return out
}

/**
 * Vue d'aide au dodge & burn : noir et blanc très contrasté. Les irrégularités de luminosité
 * (taches, cernes, petits creux) ressortent ; c'est ce qu'on égalise au pinceau.
 */
export function helperView(plane: Plane, contrast = 3): Plane {
  const out = createPlane(plane.width, plane.height)
  for (let i = 0; i < plane.r.length; i++) {
    const luma = 0.2126 * plane.r[i] + 0.7152 * plane.g[i] + 0.0722 * plane.b[i]
    const value = 1 / (1 + Math.exp(-(luma - 0.5) * contrast * 4))
    out.r[i] = out.g[i] = out.b[i] = value
  }
  return out
}

/** Luminosité moyenne d'une zone (pour les tests et le retour pédagogique). */
export function meanLuma(plane: Plane, cx: number, cy: number, radius: number) {
  let sum = 0
  let count = 0
  for (let y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(plane.height - 1, Math.ceil(cy + radius)); y++) {
    for (let x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(plane.width - 1, Math.ceil(cx + radius)); x++) {
      if (Math.hypot(x - cx, y - cy) > radius) continue
      const i = y * plane.width + x
      sum += 0.2126 * plane.r[i] + 0.7152 * plane.g[i] + 0.0722 * plane.b[i]
      count++
    }
  }
  return count ? sum / count : 0
}
