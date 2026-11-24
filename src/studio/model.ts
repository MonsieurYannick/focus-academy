import {
  AMBIENT_FULL, depthOfField, domeWeight, EXPOSURE_TARGET, inverseSquare, MODIFIERS, SENSORS,
  type CaptureMode, type ModifierId, type Vec3,
} from '../lib/photometry'
import { body as getBody, device as getDevice, deviceCandela, lens as getLens, lensMaxAperture } from '../lib/gear'
import { defaultPoseFor, eyeHeight, PEOPLE, POSES } from './people/catalog'
import { PROPS, prop as getProp } from './props/catalog'

export type AspectId = '3:2' | '4:5' | '1:1' | '16:9' | '2.39:1' | '9:16'
export type SetId = 'cyclo' | 'packshot' | 'living' | 'kitchen' | 'interview'

export interface Light {
  id: string
  name: string
  /** Appareil réel (voir src/lib/gear.ts). */
  device: string
  modifier: ModifierId
  /** Angle autour du sujet vu du dessus (degrés). 0 = côté appareil, + = à droite de l'image. */
  azimuth: number
  /** Distance horizontale au sujet (m). */
  distance: number
  /** Hauteur de la source (m). */
  height: number
  /** Puissance : 10 = maximum de l'appareil, chaque cran en dessous = −1 IL. */
  power: number
  kelvin: number
  size: number
  enabled: boolean
  aim: 'subject' | 'backdrop'
}

export interface CameraRig {
  body: string
  lens: string
  focal: number
  azimuth: number
  distance: number
  height: number
  aimHeight: number
}

export interface Settings {
  mode: CaptureMode
  aperture: number
  shutter: number
  iso: number
  kelvin: number
  ndStops: number
  fps: number
  shutterAngle: number
  aspect: AspectId
  monochrome: boolean
  /** Distance de mise au point manuelle (m) ; null = autofocus sur le sujet. */
  focusDistance: number | null
}

export interface Subject {
  kind: 'person' | 'product'
  person: string
  pose: string
  /** Produit photographié (catalogue d'objets). */
  product: string
  /** Hauteur à laquelle repose le produit (m) : sol, table, socle. */
  elevation: number
  productScale: number
  facing: number
  x: number
  z: number
}

export interface Prop {
  id: string
  kind: string
  x: number
  y: number
  z: number
  rotation: number
  scale: number
}

export interface Scene {
  version: 3
  name: string
  set: SetId
  subject: Subject
  camera: CameraRig
  lights: Light[]
  props: Prop[]
  settings: Settings
  backdrop: string
  ambient: number
}

export const ASPECTS: Record<AspectId, { label: string; ratio: number; video: boolean }> = {
  '3:2': { label: '3:2', ratio: 3 / 2, video: false },
  '4:5': { label: '4:5 portrait', ratio: 4 / 5, video: false },
  '1:1': { label: '1:1', ratio: 1, video: false },
  '16:9': { label: '16:9', ratio: 16 / 9, video: true },
  '2.39:1': { label: '2.39:1 scope', ratio: 2.39, video: true },
  '9:16': { label: '9:16 vertical', ratio: 9 / 16, video: true },
}

export const BACKDROPS: { color: string; label: string }[] = [
  { color: '#f2f1ee', label: 'Blanc arctique' },
  { color: '#9b9b97', label: 'Gris moyen' },
  { color: '#3c3d3f', label: 'Anthracite' },
  { color: '#121212', label: 'Noir' },
  { color: '#2f4a5c', label: 'Bleu tempête' },
  { color: '#b0794f', label: 'Caramel' },
  { color: '#5d6b4c', label: 'Olive' },
  { color: '#8c3b3b', label: 'Bordeaux' },
  { color: '#e7c9c2', label: 'Rose poudré' },
]

const uid = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10))

export function makeLight(partial: Partial<Light> = {}): Light {
  const item = getDevice(partial.device ?? 'profoto-b10x-plus')
  const modifier = partial.modifier ?? item.defaultModifier
  return {
    id: `light-${uid()}`,
    name: MODIFIERS[modifier].label,
    device: item.id,
    modifier,
    azimuth: -45,
    distance: 1.8,
    height: 2.2,
    power: 8,
    kelvin: item.kelvinMax,
    size: MODIFIERS[modifier].defaultSize,
    enabled: true,
    aim: 'subject',
    ...partial,
  }
}

export function makeProp(kind: string, x = -1.2, z = 0.8, y = 0): Prop {
  return { id: `prop-${uid()}`, kind, x, y, z, rotation: 0, scale: 1 }
}

export function defaultScene(): Scene {
  const scene: Scene = {
    version: 3,
    name: 'Portrait studio',
    set: 'cyclo',
    subject: { kind: 'person', person: 'Female_Adult_05', pose: defaultPoseFor('Female_Adult_05'), product: 'perfume', elevation: 0.9, productScale: 1, facing: 0, x: 0, z: 0 },
    camera: { body: 'sony-a7iv', lens: 'prime-85-14', focal: 85, azimuth: 0, distance: 3.6, height: 1.55, aimHeight: 1.4 },
    lights: [
      makeLight({ id: 'light-key', name: 'Principale', device: 'profoto-b10x-plus', modifier: 'octabox', azimuth: -45, distance: 1.7, height: 2.25, size: 1.3 }),
      makeLight({ id: 'light-rim', name: 'Contre-jour', device: 'godox-ad200pro', modifier: 'stripbox', azimuth: 140, distance: 2, height: 2.1, size: 0.35 }),
    ],
    props: [],
    settings: { mode: 'photo', aperture: 8, shutter: 1 / 125, iso: 100, kelvin: 5600, ndStops: 0, fps: 24, shutterAngle: 180, aspect: '4:5', monochrome: false, focusDistance: null },
    backdrop: '#9b9b97',
    ambient: 0.03,
  }
  return balanceLights(scene, { 'light-key': 0, 'light-rim': 1 })
}

/* -------------------------------------------------------------------------------------------- */

const rad = (deg: number) => (deg * Math.PI) / 180

/** Point visé par les sources, l'autofocus et le posemètre : les yeux, ou le cœur du produit. */
export function subjectPoint(scene: Scene): Vec3 {
  const { subject } = scene
  if (subject.kind === 'product') {
    const item = getProp(subject.product)
    return [subject.x, subject.elevation + item.size[1] * subject.productScale * 0.5, subject.z]
  }
  return [subject.x, eyeHeight(subject.person, subject.pose), subject.z]
}

export function polarToWorld(scene: Scene, azimuth: number, dist: number, height: number): Vec3 {
  return [scene.subject.x + Math.sin(rad(azimuth)) * dist, height, scene.subject.z + Math.cos(rad(azimuth)) * dist]
}

export function worldToPolar(scene: Scene, position: Vec3) {
  const dx = position[0] - scene.subject.x
  const dz = position[2] - scene.subject.z
  return {
    azimuth: Math.round(((Math.atan2(dx, dz) * 180) / Math.PI) * 10) / 10,
    distance: Math.max(0.25, Math.round(Math.hypot(dx, dz) * 100) / 100),
    height: Math.max(0.1, Math.round(position[1] * 100) / 100),
  }
}

export function lightPosition(scene: Scene, light: Light) {
  return polarToWorld(scene, light.azimuth, light.distance, light.height)
}

export function cameraPosition(scene: Scene) {
  return polarToWorld(scene, scene.camera.azimuth, scene.camera.distance, scene.camera.height)
}

export function cameraTarget(scene: Scene): Vec3 {
  return [scene.subject.x, scene.camera.aimHeight, scene.subject.z]
}

/** Fond : mur du cyclorama, ou mur principal du décor. */
export const BACKDROP_Z = -3.9

export function lightTarget(scene: Scene, light: Pick<Light, 'aim'>): Vec3 {
  return light.aim === 'backdrop' ? [scene.subject.x, 1.1, BACKDROP_Z + 0.3] : subjectPoint(scene)
}

/* ------------------------------------------------------------- Appareil et exposition */

export function effectiveShutter(settings: Settings) {
  return settings.mode === 'photo' ? settings.shutter : settings.shutterAngle / (360 * settings.fps)
}

/** Ouverture maximale de l'objectif monté à la focale choisie. */
export function maxAperture(scene: Scene) {
  return lensMaxAperture(getLens(scene.camera.lens), scene.camera.focal)
}

/** Fraction de l'image exposée par l'éclair (rideau au-delà de la vitesse de synchro). */
export function flashCoverage(scene: Scene) {
  if (scene.settings.mode !== 'photo') return 0
  const sync = getBody(scene.camera.body).sync
  if (sync === null) return 0
  if (scene.settings.shutter >= sync) return 1
  return Math.max(0.15, scene.settings.shutter / sync)
}

/**
 * Facteurs d'exposition : multipliés par l'éclairement d'une source, ils donnent sa contribution
 * à l'image (2,5 = gris moyen). Le flash ignore la vitesse sous la synchro ; le continu en dépend.
 */
export function exposureFactors(scene: Scene) {
  const settings = scene.settings
  const base = (settings.iso / 100) * 2 ** -(settings.mode === 'video' ? settings.ndStops : 0) / (settings.aperture * settings.aperture)
  return {
    flash: base * flashCoverage(scene),
    continuous: base * effectiveShutter(settings) * 125,
  }
}

export function focusDistance(scene: Scene) {
  const camera = cameraPosition(scene)
  const point = subjectPoint(scene)
  const real = Math.hypot(camera[0] - point[0], camera[1] - point[1], camera[2] - point[2])
  const minimum = getLens(scene.camera.lens).minFocus
  const wanted = scene.settings.focusDistance ?? real
  return Math.max(minimum, wanted)
}

/** Le sujet est plus près que la distance minimale de mise au point de l'objectif. */
export function tooClose(scene: Scene) {
  const camera = cameraPosition(scene)
  const point = subjectPoint(scene)
  return Math.hypot(camera[0] - point[0], camera[1] - point[1], camera[2] - point[2]) < getLens(scene.camera.lens).minFocus - 0.01
}

export function sceneDepthOfField(scene: Scene) {
  const sensor = SENSORS[getBody(scene.camera.body).sensor]
  return depthOfField(scene.camera.focal, scene.settings.aperture, focusDistance(scene), sensor.coc)
}

/* ------------------------------------------------------------------------ Lumière */

/** Atténuation dans le cône du projecteur, identique à Three.js (smoothstep entre bord et pénombre). */
export function beamFactor(source: Vec3, target: Vec3, point: Vec3, beamDeg: number, penumbra: number) {
  const axis = [target[0] - source[0], target[1] - source[1], target[2] - source[2]]
  const dir = [point[0] - source[0], point[1] - source[1], point[2] - source[2]]
  const la = Math.hypot(axis[0], axis[1], axis[2])
  const ld = Math.hypot(dir[0], dir[1], dir[2])
  if (!la || !ld) return 1
  const cos = (axis[0] * dir[0] + axis[1] * dir[1] + axis[2] * dir[2]) / (la * ld)
  const half = ((Math.min(beamDeg, 170) / 2) * Math.PI) / 180
  const coneCos = Math.cos(half)
  const penumbraCos = Math.cos(half * (1 - penumbra))
  if (cos <= coneCos) return 0
  if (cos >= penumbraCos) return 1
  const t = (cos - coneCos) / (penumbraCos - coneCos)
  return t * t * (3 - 2 * t)
}

export function lightCandela(light: Light) {
  if (!light.enabled) return 0
  return deviceCandela(getDevice(light.device), light.power, light.modifier)
}

export function lightKind(light: Light) {
  return getDevice(light.device).kind
}

/** Éclairement direct (unités moteur) d'une source au point donné, cône compris. */
export function lightIlluminanceAt(scene: Scene, light: Light, point: Vec3) {
  if (!light.enabled) return 0
  const spec = MODIFIERS[light.modifier]
  const position = lightPosition(scene, light)
  const beam = beamFactor(position, lightTarget(scene, light), point, spec.beamDeg, spec.penumbra)
  return inverseSquare(lightCandela(light), Math.hypot(position[0] - point[0], position[1] - point[1], position[2] - point[2])) * beam
}

export interface BounceSource {
  id: string
  position: Vec3
  intensity: number
  kelvin: number
  /** Part de la lumière renvoyée qui vient de flashs (le reste : continu). */
  flashShare: number
}

/**
 * Réflecteurs et V-flats : la lumière reçue par le panneau est renvoyée vers le sujet
 * (diffuseur lambertien : I = E · ρ · A / π ; le réflecteur argent concentre davantage).
 */
export function bounceSources(scene: Scene): BounceSource[] {
  const point = subjectPoint(scene)
  const sources: BounceSource[] = []
  for (const item of scene.props) {
    const panel = getProp(item.kind).bounce
    if (!panel) continue
    const position: Vec3 = [item.x, item.y + panel.height, item.z]
    const normal = [point[0] - position[0], point[1] - position[1], point[2] - position[2]]
    const ln = Math.hypot(normal[0], normal[1], normal[2]) || 1
    let incoming = 0
    let flash = 0
    let weightedKelvin = 0
    for (const light of scene.lights) {
      const lp = lightPosition(scene, light)
      const toLight = [lp[0] - position[0], lp[1] - position[1], lp[2] - position[2]]
      const ll = Math.hypot(toLight[0], toLight[1], toLight[2]) || 1
      const cos = Math.max(0, (normal[0] * toLight[0] + normal[1] * toLight[1] + normal[2] * toLight[2]) / (ln * ll))
      const received = lightIlluminanceAt(scene, light, position) * cos
      incoming += received
      if (lightKind(light) === 'flash') flash += received
      weightedKelvin += received * light.kelvin
    }
    if (incoming <= 0) continue
    const area = panel.area * item.scale * item.scale
    sources.push({ id: item.id, position, intensity: (incoming * panel.albedo * area * panel.gain) / Math.PI, kelvin: weightedKelvin / incoming, flashShare: flash / incoming })
  }
  return sources
}

export interface LightReading {
  id: string
  kind: 'flash' | 'continuous' | 'mixed'
  /** Éclairement pondéré par la calotte orientée vers l'appareil. */
  illuminance: number
  /** Contribution à l'image (éclairement × facteur d'exposition). */
  exposure: number
  /** Ouverture que donnerait cette source seule. */
  aperture: number
  /** Écart avec la source qui contribue le plus (IL), null si nulle. */
  belowKey: number | null
}

export function meter(scene: Scene) {
  const point = subjectPoint(scene)
  const camera = cameraPosition(scene)
  const factors = exposureFactors(scene)
  const aperture2 = scene.settings.aperture * scene.settings.aperture
  const reading = (id: string, kind: LightReading['kind'], illuminance: number, factor: number): LightReading => {
    const exposure = illuminance * factor
    return { id, kind, illuminance, exposure, aperture: Math.sqrt((exposure * aperture2) / EXPOSURE_TARGET), belowKey: null }
  }
  const readings: LightReading[] = scene.lights.map((light) => {
    const illuminance = lightIlluminanceAt(scene, light, point) * domeWeight(lightPosition(scene, light), point, camera)
    return reading(light.id, lightKind(light), illuminance, lightKind(light) === 'flash' ? factors.flash : factors.continuous)
  })
  for (const bounce of bounceSources(scene)) {
    const illuminance = inverseSquare(bounce.intensity, Math.hypot(bounce.position[0] - point[0], bounce.position[1] - point[1], bounce.position[2] - point[2])) * domeWeight(bounce.position, point, camera)
    const factor = factors.flash * bounce.flashShare + factors.continuous * (1 - bounce.flashShare)
    readings.push(reading(bounce.id, 'mixed', illuminance, factor))
  }
  const key = readings.reduce<LightReading | null>((best, item) => (item.exposure > (best?.exposure ?? 0) ? item : best), null)
  for (const item of readings) item.belowKey = key && item.exposure > 0 ? Math.log2(key.exposure / item.exposure) : null
  const ambient = scene.ambient * AMBIENT_FULL
  const total = readings.reduce((sum, item) => sum + item.exposure, 0) + ambient * factors.continuous
  return {
    readings,
    keyId: key && key.exposure > 0 ? key.id : null,
    ambient,
    exposure: total,
    aperture: Math.sqrt((total * aperture2) / EXPOSURE_TARGET),
    offset: total > 0 ? Math.log2(total / EXPOSURE_TARGET) : -Infinity,
  }
}

/** Éclairement du fond derrière le sujet, comparé au sujet (IL). Positif = fond plus clair. */
export function backdropVersusSubject(scene: Scene) {
  const point: Vec3 = [scene.subject.x, 1.2, BACKDROP_Z]
  const factors = exposureFactors(scene)
  const onBackdrop = scene.lights.reduce((sum, light) => sum + lightIlluminanceAt(scene, light, point) * (lightKind(light) === 'flash' ? factors.flash : factors.continuous), 0) + scene.ambient * AMBIENT_FULL * factors.continuous
  const onSubject = meter(scene).exposure
  if (onBackdrop <= 0 || onSubject <= 0) return -Infinity
  return Math.log2(onBackdrop / onSubject)
}

/**
 * Règle la puissance des sources pour obtenir une exposition juste avec les réglages actuels :
 * `ratios` donne l'écart voulu (IL) de chaque source sous la principale ; une source visant le fond
 * reçoit l'écart voulu entre fond et sujet (positif = fond plus clair). Les sources absentes de
 * `ratios` gardent leur puissance. `offset` décale volontairement l'exposition (IL).
 */
export function balanceLights(scene: Scene, ratios: Record<string, number>, offset = 0): Scene {
  let next = scene
  for (let pass = 0; pass < 4; pass++) {
    const factors = exposureFactors(next)
    const point = subjectPoint(next)
    const camera = cameraPosition(next)
    const fixed = meter({ ...next, lights: next.lights.map((light) => (light.id in ratios ? { ...light, enabled: false } : light)) }).exposure
    const subjectLights = next.lights.filter((light) => light.id in ratios && light.aim === 'subject' && light.enabled)
    const weights = subjectLights.reduce((sum, light) => sum + 2 ** -ratios[light.id], 0)
    const keyExposure = Math.max(0.001, (EXPOSURE_TARGET * 2 ** offset - fixed) / Math.max(weights, 1e-6))
    const backdropCount = Math.max(1, next.lights.filter((item) => item.aim === 'backdrop' && item.enabled && item.id in ratios).length)
    next = {
      ...next,
      lights: next.lights.map((light) => {
        if (!(light.id in ratios) || !light.enabled) return light
        const factor = lightKind(light) === 'flash' ? factors.flash : factors.continuous
        if (factor <= 0) return light
        const full = { ...light, power: 10 }
        let wanted: number
        let unit: number
        if (light.aim === 'backdrop') {
          const target: Vec3 = [next.subject.x, 1.2, BACKDROP_Z]
          wanted = (EXPOSURE_TARGET * 2 ** (offset + ratios[light.id])) / backdropCount
          unit = lightIlluminanceAt(next, full, target) * factor
        } else {
          wanted = keyExposure * 2 ** -ratios[light.id]
          unit = lightIlluminanceAt(next, full, point) * domeWeight(lightPosition(next, full), point, camera) * factor
        }
        if (unit <= 0) return light
        const range = getDevice(light.device).rangeStops
        const power = Math.max(10 - range, Math.min(10, 10 + Math.log2(wanted / unit)))
        return { ...light, power: Math.round(power * 10) / 10 }
      }),
    }
  }
  // Correction finale : si une source a atteint une butée de puissance, les autres compensent.
  for (let pass = 0; pass < 3; pass++) {
    const error = meter(next).offset - offset
    if (!Number.isFinite(error) || Math.abs(error) < 0.04) break
    next = {
      ...next,
      lights: next.lights.map((light) => {
        if (!(light.id in ratios) || !light.enabled || light.aim === 'backdrop') return light
        const range = getDevice(light.device).rangeStops
        if (light.power >= 10 && error < 0) return light
        if (light.power <= 10 - range && error > 0) return light
        return { ...light, power: Math.round(Math.max(10 - range, Math.min(10, light.power - error)) * 10) / 10 }
      }),
    }
  }
  return next
}

/** Angle signé entre l'axe sujet→appareil et sujet→source, vu du dessus (degrés). */
export function angleFromCamera(scene: Scene, light: Light) {
  let delta = light.azimuth - scene.camera.azimuth
  while (delta > 180) delta -= 360
  while (delta < -180) delta += 360
  return delta
}

export function frameAspect(scene: Scene) {
  return ASPECTS[scene.settings.aspect].ratio
}

/**
 * Hauteur (mm) de l'image sur le capteur pour le format choisi.
 * Formats verticaux : l'appareil est tenu en portrait, le grand côté du capteur devient vertical.
 */
export function frameHeightMm(scene: Scene) {
  const sensor = SENSORS[getBody(scene.camera.body).sensor]
  const ratio = frameAspect(scene)
  if (ratio < 1) return Math.min(sensor.width, sensor.height / ratio)
  return Math.min(sensor.height, sensor.width / ratio)
}

/** Garde les réglages dans ce que permettent le boîtier et l'objectif. */
export function constrainToGear(scene: Scene): Scene {
  const cam = getBody(scene.camera.body)
  const optic = getLens(scene.camera.lens)
  const focal = Math.max(optic.focalMin, Math.min(optic.focalMax, scene.camera.focal))
  const widest = lensMaxAperture(optic, focal)
  let mode = scene.settings.mode
  if (mode === 'photo' && !cam.photo) mode = 'video'
  if (mode === 'video' && !cam.fps) mode = 'photo'
  const fps = cam.fps?.includes(scene.settings.fps) ? scene.settings.fps : cam.fps?.[0] ?? scene.settings.fps
  const aspect = ASPECTS[scene.settings.aspect].video === (mode === 'video') ? scene.settings.aspect : mode === 'video' ? '16:9' : '3:2'
  return {
    ...scene,
    camera: { ...scene.camera, focal },
    settings: {
      ...scene.settings,
      mode,
      fps,
      aspect,
      aperture: Math.min(optic.apertureMin, Math.max(widest - 0.01, scene.settings.aperture)),
      iso: Math.max(cam.isoMin, Math.min(cam.isoMax, scene.settings.iso)),
      shutter: Math.max(cam.fastest, scene.settings.shutter),
    },
  }
}

export function isScene(value: unknown): value is Scene {
  if (!value || typeof value !== 'object') return false
  const scene = value as Scene
  const finite = (n: unknown) => typeof n === 'number' && Number.isFinite(n)
  return scene.version === 3
    && typeof scene.name === 'string'
    && ['cyclo', 'packshot', 'living', 'kitchen', 'interview'].includes(scene.set)
    && !!scene.subject && (scene.subject.kind === 'person' || scene.subject.kind === 'product')
    && PEOPLE.some((item) => item.id === scene.subject.person) && POSES.some((item) => item.id === scene.subject.pose) && PROPS.some((item) => item.id === scene.subject.product)
    && finite(scene.subject.x) && finite(scene.subject.z) && finite(scene.subject.facing) && finite(scene.subject.elevation)
    && !!scene.camera && typeof scene.camera.body === 'string' && typeof scene.camera.lens === 'string' && finite(scene.camera.azimuth) && finite(scene.camera.distance) && finite(scene.camera.height) && finite(scene.camera.focal)
    && Array.isArray(scene.lights) && scene.lights.length <= 12 && scene.lights.every((light) => typeof light.id === 'string' && typeof light.device === 'string' && light.modifier in MODIFIERS && finite(light.azimuth) && finite(light.distance) && finite(light.height) && finite(light.power) && finite(light.kelvin) && finite(light.size) && typeof light.enabled === 'boolean' && (light.aim === 'subject' || light.aim === 'backdrop'))
    && Array.isArray(scene.props) && scene.props.length <= 60 && scene.props.every((item) => typeof item.id === 'string' && PROPS.some((def) => def.id === item.kind) && finite(item.x) && finite(item.y) && finite(item.z))
    && !!scene.settings && finite(scene.settings.aperture) && finite(scene.settings.shutter) && finite(scene.settings.iso) && finite(scene.settings.kelvin) && scene.settings.aspect in ASPECTS
    && typeof scene.backdrop === 'string' && finite(scene.ambient)
}
