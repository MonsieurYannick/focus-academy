import { describe, expect, it } from 'vitest'
import { backdropVersusSubject, beamFactor, constrainToGear, defaultScene, lightPosition, makeLight, makeProp, meter, worldToPolar, isScene } from './model'
import { MISSIONS } from './missions'
import { PRESETS } from './presets'
import { SETS } from './sets'

describe('scène et posemètre', () => {
  it('la scène par défaut est correctement exposée', () => {
    expect(Math.abs(meter(defaultScene()).offset)).toBeLessThan(0.3)
    expect(isScene(defaultScene())).toBe(true)
  })

  it.each(PRESETS.map((preset) => [preset.name, preset] as const))('le schéma « %s » est exposé à ±0,3 IL', (_, preset) => {
    const scene = preset.apply(defaultScene())
    expect(Math.abs(meter(scene).offset)).toBeLessThan(0.3)
  })

  it.each(SETS.map((set) => [set.name, set] as const))('le décor « %s » est valide et exposé à ±0,4 IL', (_, set) => {
    const scene = set.build()
    expect(isScene(scene)).toBe(true)
    expect(Math.abs(meter(scene).offset)).toBeLessThan(0.4)
  })

  it('le high-key éclaire le fond 1 à 1,7 IL au-dessus du visage', () => {
    const scene = PRESETS.find((preset) => preset.id === 'high-key')!.apply(defaultScene())
    const delta = backdropVersusSubject(scene)
    expect(delta).toBeGreaterThanOrEqual(1)
    expect(delta).toBeLessThanOrEqual(1.7)
  })

  it('les flashs n’éclairent pas en vidéo', () => {
    const scene = defaultScene()
    const video = meter({ ...scene, settings: { ...scene.settings, mode: 'video' } })
    expect(video.readings.filter((item) => item.kind === 'flash').every((item) => item.exposure === 0)).toBe(true)
  })

  it('au-delà de la synchro du boîtier, l’éclair ne couvre plus toute l’image', () => {
    const scene = defaultScene()
    const fast = { ...scene, settings: { ...scene.settings, shutter: 1 / 2000 } }
    expect(meter(fast).exposure).toBeLessThan(meter(scene).exposure)
  })

  it('le faisceau s’éteint hors du cône', () => {
    expect(beamFactor([0, 0, 0], [0, 0, 1], [0, 0, 5], 60, 0.5)).toBe(1)
    expect(beamFactor([0, 0, 0], [0, 0, 1], [5, 0, 0.1], 60, 0.5)).toBe(0)
  })

  it('un réflecteur renvoie de la lumière vers le visage', () => {
    const base = { ...defaultScene(), lights: [makeLight({ azimuth: -50, distance: 1.6, height: 2.2, power: 7 })], props: [] }
    const withPanel = { ...base, props: [makeProp('reflector-panel', 0.9, 0.6)] }
    expect(meter(withPanel).exposure).toBeGreaterThan(meter(base).exposure)
  })

  it('un objectif d’initiation ne peut pas ouvrir à f/1,4', () => {
    const scene = defaultScene()
    const kit = constrainToGear({ ...scene, camera: { ...scene.camera, lens: 'kit-18-55', focal: 55 }, settings: { ...scene.settings, aperture: 1.4 } })
    expect(kit.settings.aperture).toBeGreaterThanOrEqual(5.5)
  })

  it('coordonnées polaires réversibles', () => {
    const scene = defaultScene()
    const light = makeLight({ azimuth: 37, distance: 2.3, height: 1.9 })
    const polar = worldToPolar(scene, lightPosition(scene, light))
    expect(polar.azimuth).toBeCloseTo(37, 0)
    expect(polar.distance).toBeCloseTo(2.3, 1)
  })
})

describe('missions', () => {
  it.each(MISSIONS.map((mission) => [mission.title, mission] as const))('« %s » démarre avec une scène valide et non résolue', (_, mission) => {
    const scene = mission.setup()
    expect(isScene(scene)).toBe(true)
    expect(mission.steps.every((step) => step.check(scene))).toBe(false)
  })
})
