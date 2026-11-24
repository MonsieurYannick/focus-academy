import { device, LIGHT_DEVICES } from '../lib/gear'
import { MODIFIERS } from '../lib/photometry'
import {
  angleFromCamera, backdropVersusSubject, balanceLights, defaultScene, flashCoverage, lightKind, makeLight, makeProp, meter,
  sceneDepthOfField, subjectPoint, tooClose, type Scene,
} from './model'
import { prop } from './props/catalog'
import { setInfo } from './sets'

export interface MissionStep {
  label: string
  check: (scene: Scene) => boolean
}

export interface Mission {
  id: string
  chapter: string
  title: string
  level: 'Débutant' | 'Intermédiaire' | 'Avancé'
  lesson: string
  steps: MissionStep[]
  hint: string
  setup: () => Scene
}

const active = (scene: Scene) => scene.lights.filter((light) => light.enabled)
const exposedWithin = (tolerance: number) => (scene: Scene) => Math.abs(meter(scene).offset) <= tolerance
const keyLight = (scene: Scene) => {
  const id = meter(scene).keyId
  return scene.lights.find((light) => light.id === id) ?? null
}
const reading = (scene: Scene, id: string) => meter(scene).readings.find((item) => item.id === id)
const aboveEyes = (scene: Scene, height: number) => height - subjectPoint(scene)[1]

export const MISSIONS: Mission[] = [
  {
    id: 'meter-basics', chapter: '1 · Exposition', title: 'Lire le posemètre', level: 'Débutant',
    lesson: 'En studio, on mesure la lumière qui tombe sur le sujet (mesure incidente). Le posemètre indique l’ouverture à utiliser pour une ISO donnée. Au flash, la vitesse ne change pas l’exposition tant qu’elle reste sous la vitesse de synchro du boîtier.',
    steps: [
      { label: 'Garder l’ISO à 100', check: (scene) => scene.settings.iso === 100 },
      { label: 'Régler l’ouverture pour que le posemètre affiche ±0,3 IL', check: exposedWithin(0.3) },
      { label: 'Rester sous la vitesse de synchro du boîtier', check: (scene) => flashCoverage(scene) === 1 },
    ],
    hint: 'Lis la valeur « Mesuré » sous le posemètre, puis tourne la molette d’ouverture jusqu’à cette valeur.',
    setup: () => {
      const base = defaultScene()
      const scene = balanceLights({ ...base, lights: [makeLight({ id: 'k', name: 'Principale', device: 'godox-ad600pro', modifier: 'softbox', azimuth: -40, distance: 2, height: 2.2 })] }, { k: 0 })
      return { ...scene, settings: { ...scene.settings, aperture: 2.8 } }
    },
  },
  {
    id: 'inverse-square', chapter: '1 · Exposition', title: 'La loi du carré inverse', level: 'Débutant',
    lesson: 'Doubler la distance entre la source et le sujet divise l’éclairement par quatre : on perd 2 IL. Pour garder la même exposition, il faut 2 IL de puissance en plus (ou ouvrir de 2 diaphragmes).',
    steps: [
      { label: 'Éloigner la principale à 3,4 m ou plus (elle est à 1,7 m)', check: (scene) => (scene.lights[0]?.distance ?? 0) >= 3.4 },
      { label: 'Garder f/8 et ISO 100', check: (scene) => scene.settings.aperture === 8 && scene.settings.iso === 100 },
      { label: 'Compenser à la puissance du flash pour revenir à ±0,3 IL', check: exposedWithin(0.3) },
    ],
    hint: 'Chaque cran de puissance (1/2 → 1/1) double la lumière. Il faut environ deux crans.',
    setup: () => {
      const base = defaultScene()
      return balanceLights({ ...base, lights: [makeLight({ id: 'k', name: 'Principale', device: 'godox-ad600pro', modifier: 'softbox', azimuth: -40, distance: 1.7, height: 1.9 })] }, { k: 0 })
    },
  },
  {
    id: 'enough-power', chapter: '2 · Matériel', title: 'Avoir assez de puissance', level: 'Intermédiaire',
    lesson: 'Un flash cobra (≈ 76 Ws) suffit en tête nue, mais une grande boîte à lumière lui fait perdre près de 3 IL. Pour travailler à f/11 avec une octabox, il faut un flash de studio de plusieurs centaines de joules.',
    steps: [
      { label: 'Garder l’octabox et f/11 à ISO 100', check: (scene) => scene.lights[0]?.modifier === 'octabox' && scene.settings.aperture === 11 && scene.settings.iso === 100 },
      { label: 'Choisir un flash d’au moins 500 Ws', check: (scene) => device(scene.lights[0]?.device ?? '').watts >= 500 && lightKind(scene.lights[0]) === 'flash' },
      { label: 'Exposition à ±0,3 IL', check: exposedWithin(0.3) },
    ],
    hint: 'Le flash cobra est déjà à pleine puissance (1/1). Change d’appareil dans l’inspecteur de la source.',
    setup: () => {
      const base = defaultScene()
      const scene: Scene = { ...base, lights: [makeLight({ id: 'k', name: 'Principale', device: 'godox-tt600', modifier: 'octabox', azimuth: -40, distance: 2, height: 2.2, power: 10, size: 1.3 })], settings: { ...base.settings, aperture: 11, iso: 100 } }
      return scene
    },
  },
  {
    id: 'rembrandt', chapter: '3 · Schémas portrait', title: 'Construire un Rembrandt', level: 'Intermédiaire',
    lesson: 'Le Rembrandt utilise une seule source à environ 45° de l’axe et au-dessus des yeux. L’ombre du nez rejoint celle de la joue et laisse un triangle de lumière sous l’œil côté ombre.',
    steps: [
      { label: 'Une seule source allumée', check: (scene) => active(scene).length === 1 },
      { label: 'Source entre 35° et 60° de l’axe de l’appareil', check: (scene) => { const light = active(scene)[0]; const angle = light ? Math.abs(angleFromCamera(scene, light)) : 0; return angle >= 35 && angle <= 60 } },
      { label: 'Source 40 à 110 cm au-dessus des yeux', check: (scene) => { const light = active(scene)[0]; const delta = light ? aboveEyes(scene, light.height) : 0; return delta >= 0.4 && delta <= 1.1 } },
      { label: 'Exposition à ±0,5 IL', check: exposedWithin(0.5) },
    ],
    hint: 'Regarde la vue Photo et cherche le triangle de lumière sur la joue opposée à la source.',
    setup: () => {
      const base = defaultScene()
      return balanceLights({ ...base, backdrop: '#3c3d3f', lights: [makeLight({ id: 'k', name: 'Principale', device: 'profoto-b10x-plus', modifier: 'softbox', azimuth: -10, distance: 1.6, height: 1.7 })] }, { k: 0 })
    },
  },
  {
    id: 'ratio', chapter: '3 · Schémas portrait', title: 'Maîtriser le ratio d’éclairage', level: 'Intermédiaire',
    lesson: 'Le ratio compare la principale au débouchage. 1 IL d’écart (2:1) donne un rendu doux, 2 IL (4:1) un rendu sculpté, 3 IL (8:1) un rendu dramatique. On le règle à la puissance, sans toucher à l’appareil.',
    steps: [
      { label: 'Principale et débouchage de part et d’autre de l’axe', check: (scene) => { const lights = active(scene); return lights.length >= 2 && lights.some((l) => angleFromCamera(scene, l) < -10) && lights.some((l) => angleFromCamera(scene, l) > 10) } },
      { label: 'Débouchage 2 IL sous la principale (±0,3)', check: (scene) => { const key = keyLight(scene); return active(scene).some((light) => light.id !== key?.id && Math.abs((reading(scene, light.id)?.belowKey ?? 0) - 2) <= 0.3) } },
      { label: 'Exposition à ±0,5 IL', check: exposedWithin(0.5) },
    ],
    hint: 'La colonne de droite de la liste des lumières donne l’écart exact de chaque source avec la principale.',
    setup: () => {
      const base = defaultScene()
      return balanceLights({ ...base, lights: [
        makeLight({ id: 'k', name: 'Principale', device: 'godox-ad600pro', modifier: 'softbox', azimuth: -45, distance: 1.8, height: 2.2 }),
        makeLight({ id: 'f', name: 'Débouchage', device: 'godox-ad600pro', modifier: 'octabox', azimuth: 50, distance: 2.2, height: 1.7, size: 1.3 }),
      ] }, { k: 0, f: 0 })
    },
  },
  {
    id: 'rim', chapter: '4 · Séparer du fond', title: 'Détacher avec un contre-jour', level: 'Intermédiaire',
    lesson: 'Sur un fond sombre, les cheveux et les épaules se confondent avec le décor. Un contre-jour placé derrière le sujet dessine un liseré lumineux qui sépare la silhouette du fond.',
    steps: [
      { label: 'Fond sombre (anthracite ou noir)', check: (scene) => ['#3c3d3f', '#121212'].includes(scene.backdrop) },
      { label: 'Une source à plus de 120° de l’axe (derrière le sujet)', check: (scene) => active(scene).some((light) => Math.abs(angleFromCamera(scene, light)) > 120) },
      { label: 'Cette source est plus haute que la tête', check: (scene) => active(scene).some((light) => Math.abs(angleFromCamera(scene, light)) > 120 && aboveEyes(scene, light.height) > 0.3) },
      { label: 'Exposition du visage à ±0,5 IL', check: exposedWithin(0.5) },
    ],
    hint: 'Une stripbox étroite limite les débordements dans l’objectif.',
    setup: () => {
      const base = defaultScene()
      return balanceLights({ ...base, backdrop: '#9b9b97', lights: [makeLight({ id: 'k', name: 'Principale', device: 'profoto-b10x-plus', modifier: 'softbox', azimuth: -45, distance: 1.8, height: 2.2 })] }, { k: 0 })
    },
  },
  {
    id: 'high-key', chapter: '4 · Séparer du fond', title: 'Fond blanc pur (high-key)', level: 'Avancé',
    lesson: 'Un fond blanc éclairé comme le visage sort gris. Pour qu’il devienne blanc pur, il faut l’éclairer séparément 1 à 1,5 IL au-dessus du visage — pas plus, sinon la lumière déborde et voile l’image.',
    steps: [
      { label: 'Fond blanc', check: (scene) => scene.backdrop === '#f2f1ee' },
      { label: 'Au moins une source orientée vers le fond', check: (scene) => active(scene).some((light) => light.aim === 'backdrop') },
      { label: 'Fond entre +1 et +1,7 IL au-dessus du visage', check: (scene) => { const delta = backdropVersusSubject(scene); return delta >= 1 && delta <= 1.7 } },
      { label: 'Exposition du visage à ±0,5 IL', check: exposedWithin(0.5) },
    ],
    hint: 'Ajoute une source, choisis « Viser : fond » et place-la derrière le sujet, cachée de l’appareil.',
    setup: () => {
      const base = defaultScene()
      return balanceLights({ ...base, backdrop: '#f2f1ee', lights: [makeLight({ id: 'k', name: 'Principale', device: 'broncolor-siros-800l', modifier: 'octabox', azimuth: -25, distance: 1.8, height: 2.1, size: 1.5 })] }, { k: 0 })
    },
  },
  {
    id: 'bounce', chapter: '5 · Lumière naturelle', title: 'Fenêtre et réflecteur', level: 'Intermédiaire',
    lesson: 'La lumière d’une fenêtre est douce mais très directionnelle : le côté opposé tombe dans l’ombre. Un V-flat ou un réflecteur placé en face renvoie une partie de cette lumière et équilibre le visage, sans aucun projecteur.',
    steps: [
      { label: 'Garder la fenêtre comme seule source', check: (scene) => active(scene).length === 1 && active(scene)[0].modifier === 'window' },
      { label: 'Ajouter un réflecteur ou un V-flat', check: (scene) => scene.props.some((item) => prop(item.kind).bounce) },
      { label: 'Le panneau renvoie entre 1 et 2,5 IL sous la fenêtre', check: (scene) => scene.props.some((item) => { const value = reading(scene, item.id)?.belowKey; return value !== null && value !== undefined && value >= 1 && value <= 2.5 }) },
      { label: 'Exposition à ±0,5 IL (avec l’ISO ou la vitesse)', check: exposedWithin(0.5) },
    ],
    hint: 'Place le panneau du côté opposé à la fenêtre, à moins d’1,5 m du visage.',
    setup: () => {
      const scene = setInfo('living').build()
      return { ...scene, props: scene.props.filter((item) => !prop(item.kind).bounce), settings: { ...scene.settings, iso: 100 } }
    },
  },
  {
    id: 'packshot-glass', chapter: '6 · Publicité produit', title: 'Packshot de parfum', level: 'Avancé',
    lesson: 'Le verre ne « prend » pas la lumière : il la reflète. Pour dessiner un flacon, on place deux stripbox derrière lui, de chaque côté, qui créent des bords lumineux. Il faut aussi un objectif capable de faire le point de près et assez de profondeur de champ pour tout le produit.',
    steps: [
      { label: 'Objectif macro, mise au point possible', check: (scene) => scene.camera.lens === 'macro-100' && !tooClose(scene) },
      { label: 'Deux stripbox derrière le flacon (à plus de 100° de l’axe)', check: (scene) => active(scene).filter((light) => light.modifier === 'stripbox' && Math.abs(angleFromCamera(scene, light)) > 100).length >= 2 },
      { label: 'Profondeur de champ d’au moins 4 cm', check: (scene) => sceneDepthOfField(scene).total >= 0.04 },
      { label: 'Exposition à ±0,5 IL', check: exposedWithin(0.5) },
    ],
    hint: 'Ferme le diaphragme (f/11 – f/16) pour la profondeur de champ et compense à la puissance des flashs.',
    setup: () => {
      const scene = setInfo('packshot').build()
      return balanceLights({ ...scene, camera: { ...scene.camera, lens: 'zoom-24-105-f4', focal: 105, distance: 0.6 }, lights: [makeLight({ id: 'k', name: 'Softbox', device: 'godox-ad200pro', modifier: 'softbox', azimuth: -40, distance: 0.8, height: 1.2 })], settings: { ...scene.settings, aperture: 4 } }, { k: 0 })
    },
  },
  {
    id: 'shallow-dof', chapter: '7 · Optique', title: 'Faible profondeur de champ au flash', level: 'Avancé',
    lesson: 'Ouvrir à f/1,4 réduit la zone nette, mais laisse passer 5 IL de plus qu’à f/8. Au flash, on ne peut pas compenser avec la vitesse (synchro) : il faut baisser la puissance, éloigner la source ou baisser l’ISO. Un objectif d’entrée de gamme ne permet tout simplement pas d’ouvrir autant.',
    steps: [
      { label: 'Objectif ouvrant à f/1,8 ou plus', check: (scene) => ['prime-50-18', 'prime-85-14', 'prime-35-14', 'cine-50-t15'].includes(scene.camera.lens) },
      { label: 'Zone de netteté inférieure à 10 cm', check: (scene) => sceneDepthOfField(scene).total < 0.1 },
      { label: 'Vitesse sous la synchro', check: (scene) => flashCoverage(scene) === 1 },
      { label: 'Exposition à ±0,5 IL', check: exposedWithin(0.5) },
    ],
    hint: 'Change l’objectif dans l’inspecteur de l’appareil, puis baisse la puissance de plusieurs crans.',
    setup: () => {
      const base = defaultScene()
      return { ...base, camera: { ...base.camera, lens: 'kit-18-55', focal: 55, distance: 2.4 } }
    },
  },
  {
    id: 'video-180', chapter: '8 · Vidéo', title: 'Exposer en vidéo avec la règle des 180°', level: 'Avancé',
    lesson: 'En vidéo, l’obturateur sert au rendu du mouvement : on le fixe à 180° (1/48 s à 24 i/s). En lumière continue, on règle l’exposition avec l’ouverture, l’ISO ou un filtre ND. Les flashs, eux, ne servent à rien en vidéo.',
    steps: [
      { label: 'Mode vidéo, 24 ou 25 i/s', check: (scene) => scene.settings.mode === 'video' && [24, 25].includes(scene.settings.fps) },
      { label: 'Angle d’obturation à 180°', check: (scene) => scene.settings.shutterAngle === 180 },
      { label: 'Uniquement des lumières continues allumées', check: (scene) => active(scene).length > 0 && active(scene).every((light) => lightKind(light) === 'continuous') },
      { label: 'Ouverture f/2,8 ou plus grande et exposition à ±0,5 IL grâce au ND', check: (scene) => scene.settings.aperture <= 2.8 && scene.settings.ndStops > 0 && Math.abs(meter(scene).offset) <= 0.5 },
    ],
    hint: 'Remplace le flash par une LED (ex. Aputure LS 600d Pro), puis ajoute des crans de ND jusqu’à 0 IL.',
    setup: () => {
      const base = defaultScene()
      return { ...base, camera: { ...base.camera, body: 'sony-fx3', lens: 'zoom-24-70-f28', focal: 70 }, settings: { ...base.settings, mode: 'video', aspect: '16:9', aperture: 8, iso: 800 } }
    },
  },
]

/** Pour l'interface : appareils disponibles par type, du moins cher au plus cher. */
export const DEVICE_GROUPS = ['flash', 'continuous'].map((kind) => LIGHT_DEVICES.filter((item) => item.kind === kind))

export function modifierLabel(id: keyof typeof MODIFIERS) {
  return MODIFIERS[id].label
}

export { makeProp }
