import { balanceLights, defaultScene, makeLight, makeProp, type Scene, type SetId } from './model'
import { defaultPoseFor } from './people/catalog'
import { prop } from './props/catalog'

export interface SetInfo {
  id: SetId
  name: string
  kind: 'Portrait' | 'Produit' | 'Lifestyle' | 'Food' | 'Vidéo'
  summary: string
  /** Scène de départ complète, exposition équilibrée. */
  build: () => Scene
}

/** Pose un objet sur une surface (table, socle) : renvoie la hauteur de pose. */
const on = (surfaceId: string) => prop(surfaceId).surface ?? prop(surfaceId).size[1]

export const SETS: SetInfo[] = [
  {
    id: 'cyclo', name: 'Studio cyclorama', kind: 'Portrait',
    summary: 'Le studio classique : fond continu sans angle, flashs sur pieds. Idéal pour apprendre les schémas d’éclairage du portrait.',
    build: () => defaultScene(),
  },
  {
    id: 'packshot', name: 'Table de packshot', kind: 'Produit',
    summary: 'Photo de produit pour la publicité : table, papier en courbe, objectif macro et deux stripbox pour dessiner les bords du flacon.',
    build: () => {
      const base = defaultScene()
      const scene: Scene = {
        ...base,
        name: 'Packshot parfum',
        set: 'packshot',
        subject: { ...base.subject, kind: 'product', product: 'perfume', elevation: on('studio-table'), productScale: 1, x: 0, z: 0, facing: 0 },
        camera: { body: 'canon-r6ii', lens: 'macro-100', focal: 100, azimuth: 0, distance: 0.75, height: 0.95, aimHeight: 0.84 },
        props: [{ ...makeProp('studio-table', 0, -0.1), id: 'prop-table' }, { ...makeProp('acrylic-block', 0.16, 0.06, on('studio-table')), id: 'prop-acrylic' }],
        lights: [
          makeLight({ id: 'l-left', name: 'Stripbox gauche', device: 'godox-ad600pro', modifier: 'stripbox', azimuth: -115, distance: 0.7, height: 1, size: 0.3 }),
          makeLight({ id: 'l-right', name: 'Stripbox droite', device: 'godox-ad600pro', modifier: 'stripbox', azimuth: 115, distance: 0.7, height: 1, size: 0.3 }),
          makeLight({ id: 'l-top', name: 'Softbox dessus', device: 'godox-ad200pro', modifier: 'softbox', azimuth: 10, distance: 0.35, height: 1.6, size: 0.9 }),
        ],
        settings: { ...base.settings, mode: 'photo', aperture: 11, iso: 100, shutter: 1 / 160, aspect: '4:5', kelvin: 5600 },
        backdrop: '#f2f1ee',
        ambient: 0.01,
      }
      return balanceLights(scene, { 'l-left': 0.3, 'l-right': 0.3, 'l-top': 0 })
    },
  },
  {
    id: 'living', name: 'Salon lifestyle', kind: 'Lifestyle',
    summary: 'Un salon avec une grande fenêtre : lumière naturelle douce, débouchée au V-flat. La lumière du jour change selon la météo.',
    build: () => {
      const base = defaultScene()
      const person = 'Female_Party_02'
      const scene: Scene = {
        ...base,
        name: 'Lifestyle au salon',
        set: 'living',
        subject: { ...base.subject, kind: 'person', person, pose: 'f_cell_phone_textmessage', x: 0, z: 0, facing: 15 },
        camera: { body: 'fuji-xt5', lens: 'prime-35-14', focal: 35, azimuth: 10, distance: 3, height: 1.5, aimHeight: 1.15 },
        props: [
          { ...makeProp('Sofa_01', -0.2, -2.6), id: 'prop-sofa' },
          { ...makeProp('throw_pillows_01', -0.5, -2.55, 0.45), id: 'prop-pillows' },
          { ...makeProp('modern_coffee_table_01', 0.4, -1.5), rotation: 90, id: 'prop-coffee' },
          { ...makeProp('tea_set_01', 0.4, -1.5, prop('modern_coffee_table_01').size[1]), id: 'prop-tea' },
          { ...makeProp('potted_plant_02', -1.7, -2.9), id: 'prop-plant' },
          { ...makeProp('side_table_01', 1.5, -2.7), id: 'prop-side' },
          { ...makeProp('industrial_pipe_lamp', 1.5, -2.7, prop('side_table_01').size[1]), id: 'prop-lamp' },
          { ...makeProp('v-flat', 1.6, 0.7), id: 'prop-vflat' },
        ],
        lights: [
          makeLight({ id: 'l-window', name: 'Fenêtre', device: 'window-overcast', modifier: 'window', azimuth: -78, distance: 2.5, height: 1.6, size: 1.8 }),
        ],
        settings: { ...base.settings, mode: 'photo', aperture: 2.8, iso: 400, shutter: 1 / 125, aspect: '3:2', kelvin: 6500 },
        backdrop: '#d9d2c5',
        ambient: 0.02,
      }
      // La fenêtre ne se règle pas : on ajuste l'exposition à l'appareil.
      return withExposureFromISO(scene)
    },
  },
  {
    id: 'kitchen', name: 'Cuisine & food', kind: 'Food',
    summary: 'Photo culinaire : fenêtre en contre-jour pour faire briller la nourriture, débouchage par l’avant, objectif standard en plongée.',
    build: () => {
      const base = defaultScene()
      const table = 'round_wooden_table_01'
      const top = prop(table).size[1]
      const scene: Scene = {
        ...base,
        name: 'Gâteau en contre-jour',
        set: 'kitchen',
        subject: { ...base.subject, kind: 'product', product: 'strawberry_chocolate_cake', elevation: top, productScale: 1, x: 0, z: 0, facing: 0 },
        camera: { body: 'sony-a7iv', lens: 'zoom-24-70-f28', focal: 60, azimuth: 0, distance: 0.9, height: 1.55, aimHeight: top },
        props: [
          { ...makeProp(table, 0, 0), id: 'prop-table' },
          { ...makeProp('croissant', -0.25, 0.1, top), rotation: 30, id: 'prop-croissant' },
          { ...makeProp('lemon', 0.24, 0.12, top), id: 'prop-lemon' },
          { ...makeProp('wooden_cutting_board', 0.05, -0.3, top), id: 'prop-board' },
          { ...makeProp('v-flat', 0.3, 1), id: 'prop-vflat' },
        ],
        lights: [
          makeLight({ id: 'l-window', name: 'Fenêtre (contre-jour latéral)', device: 'window-overcast', modifier: 'window', azimuth: 118, distance: 2.75, height: 1.6, size: 1.6 }),
        ],
        settings: { ...base.settings, mode: 'photo', aperture: 4, iso: 200, shutter: 1 / 60, aspect: '4:5', kelvin: 6500 },
        backdrop: '#e9e5dd',
        ambient: 0.02,
      }
      return withExposureFromISO(scene)
    },
  },
  {
    id: 'interview', name: 'Plateau interview', kind: 'Vidéo',
    summary: 'Tournage d’interview en lumière continue : key douce côté opposé à la caméra, contre-jour tungstène, fond travaillé, caméra cinéma.',
    build: () => {
      const base = defaultScene()
      const person = 'Male_Adult_07'
      const scene: Scene = {
        ...base,
        name: 'Interview',
        set: 'interview',
        subject: { ...base.subject, kind: 'person', person, pose: 'm_sit_chair_idle_relaxed_01', x: 0, z: 0, facing: -20 },
        camera: { body: 'sony-fx3', lens: 'zoom-24-70-f28', focal: 50, azimuth: -25, distance: 2.4, height: 1.25, aimHeight: 1.15 },
        props: [
          { ...makeProp('potted_plant_02', 1.4, -2.2), id: 'prop-plant' },
          { ...makeProp('side_table_01', -1.3, -2.4), id: 'prop-side' },
          { ...makeProp('desk_lamp_arm_01', -1.3, -2.4, prop('side_table_01').size[1]), id: 'prop-lamp' },
        ],
        lights: [
          makeLight({ id: 'l-key', name: 'Key', device: 'amaran-200x', modifier: 'softbox', azimuth: 45, distance: 1.6, height: 1.9, kelvin: 4300, size: 1.2 }),
          makeLight({ id: 'l-back', name: 'Contre-jour tungstène', device: 'arri-650', modifier: 'fresnel', azimuth: -150, distance: 2.2, height: 2.3, kelvin: 3200 }),
          makeLight({ id: 'l-bg', name: 'Touche de fond', device: 'godox-sl60w', modifier: 'snoot', azimuth: 165, distance: 3, height: 1.3, aim: 'backdrop' }),
        ],
        settings: { ...base.settings, mode: 'video', aperture: 2.8, iso: 800, fps: 24, shutterAngle: 180, aspect: '16:9', kelvin: 4300, ndStops: 0 },
        backdrop: '#24323d',
        ambient: 0.003,
      }
      return balanceLights(scene, { 'l-key': 0, 'l-back': 1, 'l-bg': -2.2 })
    },
  },
]

/**
 * Pour la lumière naturelle (non réglable), on cale l'ISO puis la vitesse au tiers de diaphragme
 * pour une exposition juste.
 */
import { meter as meterScene } from './model'
function withExposureFromISO(scene: Scene): Scene {
  const isos = [100, 200, 400, 800, 1600, 3200, 6400]
  const shutters = [1 / 500, 1 / 400, 1 / 320, 1 / 250, 1 / 200, 1 / 160, 1 / 125, 1 / 100, 1 / 80, 1 / 60, 1 / 50, 1 / 40, 1 / 30]
  let best = scene
  let bestError = Infinity
  for (const iso of isos) for (const shutter of shutters) {
    const candidate = { ...scene, settings: { ...scene.settings, iso, shutter } }
    const error = Math.abs(meterScene(candidate).offset) + (iso > scene.settings.iso ? 0.05 : 0)
    if (error < bestError) { best = candidate; bestError = error }
  }
  return best
}

export function setInfo(id: SetId) {
  return SETS.find((item) => item.id === id) ?? SETS[0]
}

export { defaultPoseFor }
