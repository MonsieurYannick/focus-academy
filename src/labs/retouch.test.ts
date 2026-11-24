import { describe, expect, it } from 'vitest'
import { applyExposure, blurChannel, compose, createPlane, healSpot, meanLuma, paintDodgeBurn, separate, textureEnergy } from './retouch'

function noisyPlane(width = 80, height = 80) {
  const plane = createPlane(width, height)
  let seed = 7
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < plane.r.length; i++) {
    const base = 0.5 + 0.2 * Math.sin(i / 300)
    const grain = (random() - 0.5) * 0.1
    plane.r[i] = base + grain; plane.g[i] = base * 0.8 + grain; plane.b[i] = base * 0.6 + grain
  }
  return plane
}

describe('labo retouche', () => {
  it('le flou conserve la luminosité moyenne', () => {
    const plane = noisyPlane()
    const blurred = blurChannel(plane.r, plane.width, plane.height, 4)
    const mean = (values: Float32Array) => values.reduce((sum, v) => sum + v, 0) / values.length
    expect(mean(blurred)).toBeCloseTo(mean(plane.r), 2)
  })

  it('basse + haute fréquence redonnent exactement l’original', () => {
    const plane = noisyPlane()
    const { low, high } = separate(plane, 5)
    const back = compose(low, high, 1)
    for (let i = 0; i < plane.r.length; i += 97) expect(back.r[i]).toBeCloseTo(plane.r[i], 5)
  })

  it('le correcteur efface un défaut de texture sans toucher aux tons', () => {
    const plane = noisyPlane()
    for (let y = 36; y < 44; y++) for (let x = 36; x < 44; x++) { const i = y * plane.width + x; plane.r[i] -= 0.4; plane.g[i] -= 0.4; plane.b[i] -= 0.4 }
    const { low, high } = separate(plane, 3)
    const before = textureEnergy(high, 40, 40, 5)
    healSpot(high, 40, 40, 7)
    expect(textureEnergy(high, 40, 40, 5)).toBeLessThan(before * 0.5)
    expect(low.r[40 * plane.width + 40]).toBe(separate(plane, 3).low.r[40 * plane.width + 40])
  })

  it('le dodge éclaircit, le burn assombrit', () => {
    const plane = noisyPlane()
    const layer = new Float32Array(plane.r.length)
    const before = meanLuma(plane, 20, 20, 6)
    paintDodgeBurn(layer, plane.width, plane.height, 20, 20, 8, 0.3)
    expect(meanLuma(applyExposure(plane, layer), 20, 20, 6)).toBeGreaterThan(before)
    paintDodgeBurn(layer, plane.width, plane.height, 60, 60, 8, -0.3)
    expect(meanLuma(applyExposure(plane, layer), 60, 60, 6)).toBeLessThan(meanLuma(plane, 60, 60, 6))
  })
})
