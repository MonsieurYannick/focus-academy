import { balanceLights, makeLight, makeProp, type Light, type Scene } from './model'

export interface Preset {
  id: string
  name: string
  family: 'Portrait' | 'Beauté' | 'Fond' | 'Produit' | 'Cinéma'
  summary: string
  apply: (scene: Scene) => Scene
}

/**
 * Applique un schéma : chaque source est donnée avec son écart (IL) sous la principale ;
 * les puissances sont ensuite calculées pour une exposition juste avec les réglages courants.
 */
function scheme(scene: Scene, lights: [Partial<Light>, number][], patch: Partial<Scene> = {}): Scene {
  const made = lights.map(([partial, ratio]) => [makeLight(partial), ratio] as const)
  const next: Scene = { ...scene, ...patch, lights: made.map(([light]) => light) }
  return balanceLights(next, Object.fromEntries(made.map(([light, ratio]) => [light.id, ratio])))
}

const portrait = (scene: Scene): Partial<Scene> => scene.subject.kind === 'person' ? {} : { subject: { ...scene.subject, kind: 'person' } }

export const PRESETS: Preset[] = [
  {
    id: 'rembrandt', name: 'Rembrandt', family: 'Portrait',
    summary: 'Une source à ~45° et au-dessus des yeux : un petit triangle de lumière apparaît sur la joue côté ombre.',
    apply: (scene) => scheme(scene, [[{ name: 'Principale', device: 'profoto-b10x-plus', modifier: 'softbox', azimuth: -50, distance: 1.6, height: 2.3, size: 0.9 }, 0]], { ...portrait(scene), props: [], backdrop: '#3c3d3f', ambient: 0.02 }),
  },
  {
    id: 'loop', name: 'Loop', family: 'Portrait',
    summary: 'Source à 30–40°, un peu au-dessus : l’ombre du nez forme une petite boucle vers la commissure. Un V-flat débouche.',
    apply: (scene) => scheme(scene, [[{ name: 'Principale', device: 'godox-ad600pro', modifier: 'octabox', azimuth: -35, distance: 1.7, height: 2.1, size: 1.3 }, 0]], { ...portrait(scene), props: [makeProp('v-flat', 1.3, 0.9)], backdrop: '#9b9b97', ambient: 0.03 }),
  },
  {
    id: 'butterfly', name: 'Butterfly / Paramount', family: 'Beauté',
    summary: 'Beauty dish face au sujet, haut et plongeant ; réflecteur argent sous le menton. Ombre en papillon sous le nez.',
    apply: (scene) => scheme(scene, [[{ name: 'Beauty dish', device: 'profoto-d2-1000', modifier: 'beauty-dish', azimuth: 0, distance: 1.25, height: 2.35, size: 0.55 }, 0]], { ...portrait(scene), props: [makeProp('reflector-panel', 0, 0.75)], backdrop: '#f2f1ee', ambient: 0.03 }),
  },
  {
    id: 'split', name: 'Split', family: 'Portrait',
    summary: 'Source à 90° : une moitié du visage est éclairée, l’autre dans l’ombre. Dramatique et graphique.',
    apply: (scene) => scheme(scene, [[{ name: 'Latérale', device: 'godox-ad200pro', modifier: 'stripbox', azimuth: -90, distance: 1.3, height: 1.8, size: 0.35 }, 0]], { ...portrait(scene), props: [], backdrop: '#121212', ambient: 0.01 }),
  },
  {
    id: 'clamshell', name: 'Clamshell', family: 'Beauté',
    summary: 'Deux sources face au sujet, l’une au-dessus, l’autre en dessous (1 IL plus faible) : peau lissée, ombres minimales.',
    apply: (scene) => scheme(scene, [
      [{ name: 'Haute', device: 'profoto-b10x-plus', modifier: 'beauty-dish', azimuth: 0, distance: 1.3, height: 2.3 }, 0],
      [{ name: 'Basse', device: 'profoto-b10x-plus', modifier: 'stripbox', azimuth: 0, distance: 1.1, height: 0.9, size: 0.4 }, 1],
    ], { ...portrait(scene), props: [], backdrop: '#f2f1ee', ambient: 0.03 }),
  },
  {
    id: 'three-point', name: 'Trois points', family: 'Portrait',
    summary: 'Principale, débouchage 1,5 IL plus faible de l’autre côté, contre-jour pour détacher la silhouette.',
    apply: (scene) => scheme(scene, [
      [{ name: 'Principale', device: 'godox-ad600pro', modifier: 'softbox', azimuth: -45, distance: 1.8, height: 2.2 }, 0],
      [{ name: 'Débouchage', device: 'godox-ad200pro', modifier: 'umbrella', azimuth: 50, distance: 2.4, height: 1.7, size: 1 }, 1.5],
      [{ name: 'Contre-jour', device: 'godox-ad200pro', modifier: 'stripbox', azimuth: 145, distance: 2, height: 2.2 }, 0.5],
    ], { ...portrait(scene), props: [], backdrop: '#3c3d3f', ambient: 0.02 }),
  },
  {
    id: 'high-key', name: 'High-key', family: 'Fond',
    summary: 'Fond blanc éclairé 1 à 1,5 IL au-dessus du visage par deux sources dédiées : il devient blanc pur.',
    apply: (scene) => scheme(scene, [
      [{ name: 'Principale', device: 'broncolor-siros-800l', modifier: 'octabox', azimuth: -25, distance: 1.8, height: 2.1, size: 1.5 }, 0],
      [{ name: 'Fond gauche', device: 'godox-ad600pro', modifier: 'reflector', azimuth: -150, distance: 2.6, height: 1.2, aim: 'backdrop' }, 1.3],
      [{ name: 'Fond droite', device: 'godox-ad600pro', modifier: 'reflector', azimuth: 150, distance: 2.6, height: 1.2, aim: 'backdrop' }, 1.3],
    ], { ...portrait(scene), props: [makeProp('v-flat', 1.4, 0.6)], backdrop: '#f2f1ee', ambient: 0.04 }),
  },
  {
    id: 'low-key', name: 'Low-key', family: 'Fond',
    summary: 'Fond noir, source latérale serrée et liseré : le sujet émerge de l’obscurité.',
    apply: (scene) => scheme(scene, [
      [{ name: 'Principale', device: 'profoto-b10x-plus', modifier: 'stripbox', azimuth: -70, distance: 1.4, height: 2 }, 0],
      [{ name: 'Liseré', device: 'godox-ad200pro', modifier: 'stripbox', azimuth: 130, distance: 1.8, height: 2.1 }, 0.5],
    ], { ...portrait(scene), props: [], backdrop: '#121212', ambient: 0 }),
  },
  {
    id: 'glass-edges', name: 'Bords lumineux (verre)', family: 'Produit',
    summary: 'Pour un flacon ou une bouteille : deux stripbox derrière, de chaque côté, dessinent les contours du verre sur fond sombre.',
    apply: (scene) => scheme(scene, [
      [{ name: 'Strip gauche', device: 'godox-ad600pro', modifier: 'stripbox', azimuth: -125, distance: 0.7, height: scene.camera.aimHeight + 0.1, size: 0.3 }, 0],
      [{ name: 'Strip droite', device: 'godox-ad600pro', modifier: 'stripbox', azimuth: 125, distance: 0.7, height: scene.camera.aimHeight + 0.1, size: 0.3 }, 0],
    ], { backdrop: '#121212', ambient: 0.005 }),
  },
  {
    id: 'cinema', name: 'Interview cinéma', family: 'Cinéma',
    summary: 'Lumière continue : key douce côté opposé à la caméra (short side), fresnel tungstène en contre-jour, touche sur le fond.',
    apply: (scene) => {
      const video: Scene = { ...scene, settings: { ...scene.settings, mode: 'video', aspect: '16:9', kelvin: 4300, fps: 24, shutterAngle: 180, aperture: 2.8, iso: 800 } }
      return scheme(video, [
        [{ name: 'Key LED', device: 'amaran-200x', modifier: 'softbox', azimuth: 40, distance: 1.8, height: 2, kelvin: 4300, size: 1.2 }, 0],
        [{ name: 'Backlight', device: 'arri-650', modifier: 'fresnel', azimuth: -150, distance: 2.2, height: 2.4, kelvin: 3200 }, 1],
        [{ name: 'Touche de fond', device: 'godox-sl60w', modifier: 'snoot', azimuth: 160, distance: 3, height: 1.4, aim: 'backdrop' }, -2],
      ], { ...portrait(video), props: [], backdrop: '#2f4a5c', ambient: 0.003 })
    },
  },
]
