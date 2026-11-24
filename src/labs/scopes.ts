import { chroma, luma709, SKIN_LINE, SKIN_ZONE, type Pixels } from './color'

export type ScopeKind = 'waveform' | 'parade' | 'vectorscope' | 'histogram'

const BACKGROUND = '#0b0c0d'

function grid(context: CanvasRenderingContext2D, width: number, height: number) {
  context.strokeStyle = 'rgba(255,255,255,0.08)'
  context.fillStyle = 'rgba(255,255,255,0.35)'
  context.font = '9px monospace'
  context.lineWidth = 1
  for (const level of [0, 0.25, 0.5, 0.75, 1]) {
    const y = Math.round((1 - level) * (height - 1)) + 0.5
    context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke()
    context.fillText(`${Math.round(level * 100)}`, 2, Math.max(9, y - 2))
  }
}

/** Forme d'onde : chaque colonne de l'image devient une colonne de points selon sa luminance. */
function waveform(context: CanvasRenderingContext2D, pixels: Pixels, width: number, height: number, channel: 'luma' | 0 | 1 | 2, x0 = 0, w = width, color = [120, 255, 140]) {
  const buckets = new Uint32Array(w * height)
  const step = Math.max(1, Math.floor((pixels.width * pixels.height) / 90000))
  for (let index = 0; index < pixels.width * pixels.height; index += step) {
    const i = index * 3
    const value = channel === 'luma' ? luma709(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]) : pixels.data[i + channel]
    const x = Math.min(w - 1, Math.floor(((index % pixels.width) / pixels.width) * w))
    const y = Math.min(height - 1, Math.max(0, Math.round((1 - value) * (height - 1))))
    buckets[y * w + x]++
  }
  const image = context.getImageData(x0, 0, w, height)
  const peak = Math.max(4, (pixels.height / step) * 0.15)
  for (let i = 0; i < buckets.length; i++) {
    if (!buckets[i]) continue
    const intensity = Math.min(1, Math.sqrt(buckets[i] / peak))
    const p = i * 4
    image.data[p] = Math.min(255, image.data[p] + color[0] * intensity)
    image.data[p + 1] = Math.min(255, image.data[p + 1] + color[1] * intensity)
    image.data[p + 2] = Math.min(255, image.data[p + 2] + color[2] * intensity)
    image.data[p + 3] = 255
  }
  context.putImageData(image, x0, 0)
}

function vectorscope(context: CanvasRenderingContext2D, pixels: Pixels, size: number) {
  const center = size / 2
  const radius = size * 0.46
  const scale = radius / 0.5
  // Cercles et cibles des couleurs primaires / secondaires à 75 %.
  context.strokeStyle = 'rgba(255,255,255,0.12)'
  for (const r of [0.25, 0.5, 0.75, 1]) { context.beginPath(); context.arc(center, center, radius * r, 0, Math.PI * 2); context.stroke() }
  context.font = '9px monospace'
  for (const [label, rgb] of [['R', [0.75, 0, 0]], ['J', [0.75, 0.75, 0]], ['V', [0, 0.75, 0]], ['C', [0, 0.75, 0.75]], ['B', [0, 0, 0.75]], ['M', [0.75, 0, 0.75]]] as const) {
    const [cb, cr] = chroma(rgb[0], rgb[1], rgb[2])
    const x = center + cb * scale
    const y = center - cr * scale
    context.strokeStyle = 'rgba(255,255,255,0.4)'
    context.strokeRect(x - 5, y - 5, 10, 10)
    context.fillStyle = 'rgba(255,255,255,0.6)'
    context.fillText(label, x + 7, y + 3)
  }
  // Zone de tolérance puis ligne des tons chair.
  const [from, to] = SKIN_ZONE.map((degrees) => (-degrees * Math.PI) / 180)
  context.fillStyle = 'rgba(245,181,68,0.10)'
  context.beginPath(); context.moveTo(center, center); context.arc(center, center, radius, to, from); context.closePath(); context.fill()
  const angle = (SKIN_LINE * Math.PI) / 180
  context.strokeStyle = 'rgba(245,181,68,0.7)'
  context.setLineDash([4, 3])
  context.beginPath(); context.moveTo(center, center); context.lineTo(center + Math.cos(angle) * radius, center - Math.sin(angle) * radius); context.stroke()
  context.setLineDash([])
  context.fillStyle = 'rgba(245,181,68,0.9)'
  context.fillText('peau', center + Math.cos(angle) * radius * 0.78 + 4, center - Math.sin(angle) * radius * 0.78)
  // Points de l'image.
  const image = context.getImageData(0, 0, size, size)
  const step = Math.max(1, Math.floor((pixels.width * pixels.height) / 70000))
  for (let index = 0; index < pixels.width * pixels.height; index += step) {
    const i = index * 3
    const r = pixels.data[i]; const g = pixels.data[i + 1]; const b = pixels.data[i + 2]
    const [cb, cr] = chroma(r, g, b)
    const x = Math.round(center + cb * scale)
    const y = Math.round(center - cr * scale)
    if (x < 0 || y < 0 || x >= size || y >= size) continue
    const p = (y * size + x) * 4
    image.data[p] = Math.min(255, image.data[p] + 40 + r * 60)
    image.data[p + 1] = Math.min(255, image.data[p + 1] + 40 + g * 60)
    image.data[p + 2] = Math.min(255, image.data[p + 2] + 40 + b * 60)
    image.data[p + 3] = 255
  }
  context.putImageData(image, 0, 0)
}

function histogram(context: CanvasRenderingContext2D, pixels: Pixels, width: number, height: number) {
  const bins = [new Uint32Array(128), new Uint32Array(128), new Uint32Array(128)]
  for (let i = 0; i < pixels.data.length; i += 3) for (let c = 0; c < 3; c++) bins[c][Math.min(127, Math.floor(pixels.data[i + c] * 128))]++
  const peak = Math.max(...bins.flatMap((channel) => Array.from(channel.slice(2, 126))), 1)
  context.globalCompositeOperation = 'lighter'
  ;['rgba(255,80,80,0.6)', 'rgba(80,255,120,0.55)', 'rgba(90,140,255,0.6)'].forEach((color, c) => {
    context.fillStyle = color
    context.beginPath(); context.moveTo(0, height)
    bins[c].forEach((count, bin) => context.lineTo((bin / 127) * width, height - Math.min(1, count / peak) * (height - 4)))
    context.lineTo(width, height); context.fill()
  })
  context.globalCompositeOperation = 'source-over'
}

export function drawScope(canvas: HTMLCanvasElement, pixels: Pixels, kind: ScopeKind) {
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return
  const { width, height } = canvas
  context.fillStyle = BACKGROUND
  context.fillRect(0, 0, width, height)
  if (kind === 'vectorscope') { vectorscope(context, pixels, Math.min(width, height)); return }
  if (kind === 'histogram') { histogram(context, pixels, width, height); return }
  if (kind === 'waveform') waveform(context, pixels, width, height, 'luma')
  else {
    const third = Math.floor(width / 3)
    waveform(context, pixels, width, height, 0, 0, third - 2, [255, 90, 90])
    waveform(context, pixels, width, height, 1, third, third - 2, [90, 255, 120])
    waveform(context, pixels, width, height, 2, third * 2, third - 2, [100, 150, 255])
  }
  grid(context, width, height)
}
