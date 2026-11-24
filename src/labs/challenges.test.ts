import { describe, expect, it } from 'vitest'
import { CHALLENGES } from './challenges'
import { applyGrade, neutralGrade, toLogFootage, type Grade, type Pixels } from './color'

/** Dégradé neutre du noir au blanc. */
function ramp(): Pixels {
  const data = new Float32Array(64 * 16 * 3)
  for (let i = 0; i < 64 * 16; i++) data.fill(0.05 + 0.85 * ((i % 64) / 63), i * 3, i * 3 + 3)
  return { width: 64, height: 16, data }
}

const challenge = (id: string) => CHALLENGES.find((item) => item.id === id)!
const run = (id: string, grade: Grade) => {
  const original = ramp()
  return challenge(id).measure(applyGrade(toLogFootage(original), grade), original, grade)
}

describe('défis couleur', () => {
  it('« Du Log au Rec.709 » ne se valide pas sans la LUT', () => {
    for (let exposure = -3; exposure <= 3; exposure += 0.25) for (const contrast of [1, 1.5, 2, 2.6]) {
      expect(run('lut', { ...neutralGrade(), exposure, contrast }).ok).toBe(false)
    }
  })

  it('« Du Log au Rec.709 » se valide avec la LUT et une exposition correcte', () => {
    expect(run('lut', { ...neutralGrade(), lut: true }).ok).toBe(true)
  })

  it('« Poser les noirs et les blancs » refuse la LUT', () => {
    for (let exposure = -2; exposure <= 2; exposure += 0.25) {
      expect(run('log-noirs-blancs', { ...neutralGrade(), lut: true, exposure }).ok).toBe(false)
    }
  })
})
