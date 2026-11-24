import { describe, expect, it } from 'vitest'
import { BODIES, device, deviceCandela, formatPower, guideNumberFromWatts, LENSES, LIGHT_DEVICES, lensMaxAperture, lens } from './gear'
import { MODIFIERS } from './photometry'

describe('catalogue de matériel', () => {
  it('chaque cran de puissance double la lumière', () => {
    const flash = device('godox-ad600pro')
    expect(deviceCandela(flash, 9, 'softbox') / deviceCandela(flash, 8, 'softbox')).toBeCloseTo(2, 5)
  })

  it('un flash de 600 Ws a un nombre guide d’environ 87', () => {
    expect(guideNumberFromWatts(600)).toBeCloseTo(87, 0)
  })

  it('un flash de studio 1000 Ws est plus puissant qu’un flash cobra', () => {
    expect(deviceCandela(device('profoto-d2-1000'), 10, 'softbox')).toBeGreaterThan(deviceCandela(device('godox-tt600'), 10, 'softbox') * 8)
  })

  it('la puissance ne descend pas sous la plage de l’appareil', () => {
    const speedlite = device('godox-tt600')
    expect(deviceCandela(speedlite, 0, 'bare')).toBeCloseTo(deviceCandela(speedlite, 10 - speedlite.rangeStops, 'bare'), 6)
  })

  it('affiche la puissance comme sur l’appareil', () => {
    expect(formatPower(device('godox-ad600pro'), 10)).toBe('1/1')
    expect(formatPower(device('godox-ad600pro'), 8)).toBe('1/4')
    expect(formatPower(device('aputure-600d'), 9)).toBe('50 %')
  })

  it('chaque source n’accepte que des modificateurs connus', () => {
    for (const item of LIGHT_DEVICES) {
      expect(item.modifiers.every((id) => id in MODIFIERS)).toBe(true)
      expect(item.modifiers).toContain(item.defaultModifier)
    }
  })

  it('l’ouverture des zooms à ouverture variable se ferme vers le télé', () => {
    const kit = lens('kit-18-55')
    expect(lensMaxAperture(kit, 18)).toBe(3.5)
    expect(lensMaxAperture(kit, 55)).toBe(5.6)
  })

  it('les catalogues couvrent toutes les gammes', () => {
    for (const tier of ['entry', 'mid', 'pro', 'high']) {
      expect(BODIES.some((item) => item.tier === tier)).toBe(true)
      expect(LIGHT_DEVICES.some((item) => item.tier === tier)).toBe(true)
    }
    expect(LENSES.length).toBeGreaterThanOrEqual(8)
  })
})
