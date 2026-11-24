import { describe, expect, it } from 'vitest'
import { depthOfField, domeWeight, exposureOffset, inverseSquare, meteredAperture, renderedLightColor, syncCoverage, verticalFov, type Exposure } from './photometry'

const flash: Exposure = { mode: 'photo', aperture: 8, shutter: 1 / 125, iso: 100, ndStops: 0 }

describe('photométrie', () => {
  it('applique la loi du carré inverse : deux fois plus loin = −2 IL', () => {
    const near = inverseSquare(1000, 2)
    const far = inverseSquare(1000, 4)
    expect(Math.log2(near / far)).toBeCloseTo(2, 5)
  })


  it('le posemètre et l’exposition du rendu sont cohérents', () => {
    const illuminance = 180
    const aperture = meteredAperture(illuminance, flash)
    expect(exposureOffset(illuminance, { ...flash, aperture })).toBeCloseTo(0, 5)
    expect(exposureOffset(illuminance, { ...flash, aperture: aperture * Math.SQRT2 })).toBeCloseTo(-1, 5)
  })

  it('au flash, la vitesse ne change pas l’exposition sous la synchro', () => {
    expect(exposureOffset(100, { ...flash, shutter: 1 / 60 })).toBeCloseTo(exposureOffset(100, { ...flash, shutter: 1 / 200 }), 8)
    expect(syncCoverage({ ...flash, shutter: 1 / 1000 })).toBeLessThan(1)
    expect(syncCoverage({ ...flash, shutter: 1 / 250 })).toBe(1)
  })

  it('en vidéo, le filtre ND retire exactement ses crans', () => {
    const video: Exposure = { mode: 'video', aperture: 2.8, shutter: 1 / 48, iso: 800, ndStops: 0 }
    expect(exposureOffset(100, video) - exposureOffset(100, { ...video, ndStops: 3 })).toBeCloseTo(3, 5)
  })

  it('la calotte compte une source frontale entièrement et un contre-jour presque pas', () => {
    expect(domeWeight([0, 0, 2], [0, 0, 0], [0, 0, 5])).toBeCloseTo(1, 5)
    expect(domeWeight([0, 0, -2], [0, 0, 0], [0, 0, 5])).toBeCloseTo(0, 5)
  })

  it('la balance des blancs neutralise une source à la même température', () => {
    const [r, g, b] = renderedLightColor(3200, 3200)
    expect(r).toBeCloseTo(1, 2); expect(g).toBeCloseTo(1, 2); expect(b).toBeCloseTo(1, 2)
    const [warmR, , warmB] = renderedLightColor(3200, 5500)
    expect(warmR).toBeGreaterThan(warmB)
  })

  it('profondeur de champ : fermer le diaphragme l’agrandit', () => {
    expect(depthOfField(85, 8, 3, 0.03).total).toBeGreaterThan(depthOfField(85, 1.8, 3, 0.03).total)
  })

  it('champ vertical d’un 50 mm plein format', () => {
    expect(verticalFov(50, 24)).toBeCloseTo(26.99, 1)
  })
})
