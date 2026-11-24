import { describe, expect, it } from 'vitest'
import { addCast, applyGrade, castDistance, decodeLog, encodeLog, gradePixel, lumaStats, neutralGrade, SKIN_LINE, toLogFootage, vectorAngle, wheelVector, type Pixels } from './color'

function sample(): Pixels {
  const data = new Float32Array(30 * 30 * 3)
  for (let i = 0; i < data.length; i += 3) { const k = i / data.length; data[i] = 0.2 + 0.6 * k; data[i + 1] = 0.3 + 0.4 * k; data[i + 2] = 0.5 - 0.3 * k }
  return { width: 30, height: 30, data }
}

describe('labo couleur', () => {
  it('un étalonnage neutre ne change pas l’image', () => {
    const [r, g, b] = gradePixel(0.62, 0.41, 0.33, neutralGrade())
    expect(r).toBeCloseTo(0.62, 3); expect(g).toBeCloseTo(0.41, 3); expect(b).toBeCloseTo(0.33, 3)
  })

  it('une roue décale la couleur sans changer la luminance moyenne (somme nulle)', () => {
    const [r, g, b] = wheelVector({ hue: 200, amount: 0.3, luma: 0 })
    expect(r + g + b).toBeCloseTo(0, 6)
  })

  it('la courbe Log est réversible', () => {
    for (const value of [0.01, 0.18, 0.5, 0.9]) expect(decodeLog(encodeLog(value))).toBeCloseTo(value, 3)
  })

  it('une image tournée en Log retrouve son rendu avec la LUT Rec.709', () => {
    const original = sample()
    const back = applyGrade(toLogFootage(original), { ...neutralGrade(), lut: true })
    for (let i = 0; i < original.data.length; i += 151) expect(back.data[i]).toBeCloseTo(original.data[i], 2)
  })

  it('la température réchauffe (plus de rouge, moins de bleu)', () => {
    const [r, , b] = gradePixel(0.5, 0.5, 0.5, { ...neutralGrade(), temperature: 50 })
    expect(r).toBeGreaterThan(0.5); expect(b).toBeLessThan(0.5)
  })

  it('une dominante ajoutée puis compensée revient vers l’original', () => {
    const original = sample()
    const cast = addCast(original, [0.85, 1, 1.2])
    const corrected = applyGrade(cast, { ...neutralGrade(), temperature: 55 })
    expect(castDistance(corrected, original)).toBeLessThan(castDistance(cast, original))
  })

  it('peaux claires et foncées s’alignent sur la ligne des tons chair', () => {
    for (const skin of [[0.94, 0.78, 0.69], [0.78, 0.57, 0.44], [0.45, 0.3, 0.22], [0.3, 0.19, 0.13]]) {
      const delta = Math.abs(vectorAngle(skin[0], skin[1], skin[2]) - SKIN_LINE)
      expect(Math.min(delta, 360 - delta)).toBeLessThan(12)
    }
  })

  it('les statistiques de luminance repèrent les noirs et les blancs', () => {
    const stats = lumaStats(sample())
    expect(stats.low).toBeLessThan(stats.high)
  })
})

describe('version rapide', () => {
  it('donne le même résultat que le calcul pixel par pixel', () => {
    const grade = { ...neutralGrade(), temperature: 20, tint: -5, exposure: 0.3, contrast: 1.15, saturation: 1.1, lift: { hue: 200, amount: 0.1, luma: -0.02 }, gain: { hue: 30, amount: 0.08, luma: 0.02 }, gamma: { hue: 40, amount: 0.03, luma: 0 } }
    grade.hsl.orange = { hue: 3, sat: 1.1, lum: 0.05 }
    const source = sample()
    const fast = applyGrade(source, grade)
    for (let i = 0; i < source.data.length; i += 93) {
      const base = i - (i % 3)
      const [r, g, b] = gradePixel(source.data[base], source.data[base + 1], source.data[base + 2], grade)
      expect(fast.data[base]).toBeCloseTo(r, 2); expect(fast.data[base + 1]).toBeCloseTo(g, 2); expect(fast.data[base + 2]).toBeCloseTo(b, 2)
    }
  })
})
