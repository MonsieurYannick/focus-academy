/**
 * Catalogue de matériel réel, de l'entrée de gamme au très haut de gamme.
 *
 * Valeurs indicatives, saisies sans contrôle sur les fiches des constructeurs (voir
 * docs/REPRISE.md §6), sauf les synchros α6700, R6 Mark II, X-T5, Z8 et X2D, vérifiées le 23/11/2026. Les rendements lumineux des sources continues (lux à 1 m avec réflecteur
 * standard) et le bruit des boîtiers sont des estimations : ils servent à comparer les familles
 * de matériel, pas à remplacer une fiche technique.
 */
import { MODIFIERS, type ModifierId, type SensorId } from './photometry'

export type Tier = 'entry' | 'mid' | 'pro' | 'high'
export const TIERS: Record<Tier, { label: string; order: number }> = {
  entry: { label: 'Entrée de gamme', order: 0 },
  mid: { label: 'Intermédiaire', order: 1 },
  pro: { label: 'Professionnel', order: 2 },
  high: { label: 'Haut de gamme', order: 3 },
}

/* ---------------------------------------------------------------- Boîtiers */

export interface CameraBody {
  id: string
  brand: string
  name: string
  tier: Tier
  sensor: SensorId
  megapixels: number
  isoMin: number
  isoMax: number
  /** Vitesse la plus rapide (s). */
  fastest: number
  /** Vitesse de synchronisation flash (s), null si l'appareil n'est pas prévu pour le flash. */
  sync: number | null
  /** Cadences vidéo disponibles, null si l'appareil ne filme pas. */
  fps: number[] | null
  /** Bruit relatif à haute sensibilité (1 = moyenne plein format récente). */
  noise: number
  photo: boolean
  note: string
}

export const BODIES: CameraBody[] = [
  { id: 'canon-2000d', brand: 'Canon', name: 'EOS 2000D', tier: 'entry', sensor: 'aps-c', megapixels: 24, isoMin: 100, isoMax: 6400, fastest: 1 / 4000, sync: 1 / 200, fps: [24, 25, 30], noise: 1.8, photo: true, note: 'Reflex d’initiation : bruit visible dès 1600 ISO, synchro au 1/200.' },
  { id: 'nikon-z50ii', brand: 'Nikon', name: 'Z50 II', tier: 'entry', sensor: 'aps-c', megapixels: 21, isoMin: 100, isoMax: 51200, fastest: 1 / 4000, sync: 1 / 200, fps: [24, 25, 30, 50, 60, 100, 120], noise: 1.3, photo: true, note: 'Hybride APS-C compact, polyvalent photo et vidéo.' },
  { id: 'sony-a6700', brand: 'Sony', name: 'α6700', tier: 'mid', sensor: 'aps-c', megapixels: 26, isoMin: 100, isoMax: 32000, fastest: 1 / 4000, sync: 1 / 160, fps: [24, 25, 30, 50, 60, 100, 120], noise: 1.2, photo: true, note: 'Synchro flash limitée au 1/160 : attention en extérieur.' },
  { id: 'fuji-xt5', brand: 'Fujifilm', name: 'X-T5', tier: 'mid', sensor: 'aps-c', megapixels: 40, isoMin: 125, isoMax: 12800, fastest: 1 / 8000, sync: 1 / 250, fps: [24, 25, 30, 50, 60], noise: 1.25, photo: true, note: '40 Mpx en APS-C : très détaillé, ISO de base 125.' },
  { id: 'panasonic-gh7', brand: 'Panasonic', name: 'Lumix GH7', tier: 'mid', sensor: 'm43', megapixels: 25, isoMin: 100, isoMax: 25600, fastest: 1 / 8000, sync: 1 / 250, fps: [24, 25, 30, 50, 60, 100, 120], noise: 1.45, photo: true, note: 'Hybride orienté vidéo, petit capteur : grande profondeur de champ.' },
  { id: 'canon-r6ii', brand: 'Canon', name: 'EOS R6 Mark II', tier: 'pro', sensor: 'full-frame', megapixels: 24, isoMin: 100, isoMax: 102400, fastest: 1 / 8000, sync: 1 / 250, fps: [24, 25, 30, 50, 60, 100, 120], noise: 0.8, photo: true, note: 'Plein format excellent en basse lumière.' },
  { id: 'sony-a7iv', brand: 'Sony', name: 'α7 IV', tier: 'pro', sensor: 'full-frame', megapixels: 33, isoMin: 100, isoMax: 51200, fastest: 1 / 8000, sync: 1 / 250, fps: [24, 25, 30, 50, 60], noise: 0.9, photo: true, note: 'Le plein format « à tout faire » des studios.' },
  { id: 'sony-fx3', brand: 'Sony', name: 'FX3', tier: 'pro', sensor: 'full-frame', megapixels: 12, isoMin: 80, isoMax: 102400, fastest: 1 / 8000, sync: null, fps: [24, 25, 30, 50, 60, 100, 120], noise: 0.6, photo: false, note: 'Caméra cinéma compacte, double ISO natif : très peu de bruit.' },
  { id: 'bmpcc-6k', brand: 'Blackmagic', name: 'Pocket Cinema 6K G2', tier: 'mid', sensor: 'super-35', megapixels: 21, isoMin: 100, isoMax: 25600, fastest: 1 / 2000, sync: null, fps: [24, 25, 30, 50, 60], noise: 1.3, photo: false, note: 'Caméra cinéma abordable, capteur Super 35.' },
  { id: 'nikon-z8', brand: 'Nikon', name: 'Z8', tier: 'high', sensor: 'full-frame', megapixels: 46, isoMin: 64, isoMax: 25600, fastest: 1 / 32000, sync: 1 / 200, fps: [24, 25, 30, 50, 60, 100, 120], noise: 0.85, photo: true, note: 'Obturateur électronique uniquement : synchro flash au 1/200 (1/250 à puissance réduite).' },
  { id: 'hasselblad-x2d', brand: 'Hasselblad', name: 'X2D 100C', tier: 'high', sensor: 'medium-format', megapixels: 100, isoMin: 64, isoMax: 25600, fastest: 1 / 4000, sync: 1 / 4000, fps: null, noise: 0.7, photo: true, note: 'Moyen format 100 Mpx, obturateur central : synchro flash jusqu’au 1/4000.' },
  { id: 'arri-alexa-mini-lf', brand: 'ARRI', name: 'ALEXA Mini LF', tier: 'high', sensor: 'large-format', megapixels: 19, isoMin: 160, isoMax: 3200, fastest: 1 / 2000, sync: null, fps: [24, 25, 30, 50, 60], noise: 0.45, photo: false, note: 'Référence du cinéma : immense latitude, rendu très doux du bruit.' },
]

/* ---------------------------------------------------------------- Objectifs */

export interface Lens {
  id: string
  name: string
  tier: Tier
  focalMin: number
  focalMax: number
  /** Ouverture maximale à la focale la plus courte et la plus longue. */
  apertureWide: number
  apertureTele: number
  apertureMin: number
  /** Distance minimale de mise au point (m). */
  minFocus: number
  note: string
}

export const LENSES: Lens[] = [
  { id: 'kit-18-55', name: 'Zoom 18–55 mm f/3,5–5,6', tier: 'entry', focalMin: 18, focalMax: 55, apertureWide: 3.5, apertureTele: 5.6, apertureMin: 22, minFocus: 0.25, note: 'Zoom fourni avec les boîtiers d’initiation : ouverture limitée.' },
  { id: 'prime-50-18', name: '50 mm f/1,8', tier: 'entry', focalMin: 50, focalMax: 50, apertureWide: 1.8, apertureTele: 1.8, apertureMin: 22, minFocus: 0.45, note: 'Le « cinquante » : lumineux, léger, peu coûteux.' },
  { id: 'zoom-24-105-f4', name: 'Zoom 24–105 mm f/4', tier: 'mid', focalMin: 24, focalMax: 105, apertureWide: 4, apertureTele: 4, apertureMin: 22, minFocus: 0.45, note: 'Zoom polyvalent à ouverture constante.' },
  { id: 'macro-100', name: 'Macro 100 mm f/2,8', tier: 'mid', focalMin: 100, focalMax: 100, apertureWide: 2.8, apertureTele: 2.8, apertureMin: 32, minFocus: 0.3, note: 'Objectif de packshot : mise au point très proche.' },
  { id: 'prime-35-14', name: '35 mm f/1,4', tier: 'pro', focalMin: 35, focalMax: 35, apertureWide: 1.4, apertureTele: 1.4, apertureMin: 16, minFocus: 0.3, note: 'Grand-angle lumineux, reportage et lifestyle.' },
  { id: 'prime-85-14', name: '85 mm f/1,4', tier: 'pro', focalMin: 85, focalMax: 85, apertureWide: 1.4, apertureTele: 1.4, apertureMin: 16, minFocus: 0.85, note: 'Le portrait par excellence : perspective flatteuse, flou crémeux.' },
  { id: 'zoom-24-70-f28', name: 'Zoom 24–70 mm f/2,8', tier: 'pro', focalMin: 24, focalMax: 70, apertureWide: 2.8, apertureTele: 2.8, apertureMin: 22, minFocus: 0.38, note: 'Le zoom standard des professionnels.' },
  { id: 'zoom-70-200-f28', name: 'Zoom 70–200 mm f/2,8', tier: 'pro', focalMin: 70, focalMax: 200, apertureWide: 2.8, apertureTele: 2.8, apertureMin: 22, minFocus: 1.2, note: 'Téléobjectif lumineux : compression des plans, fond très flou.' },
  { id: 'cine-50-t15', name: 'Optique cinéma 50 mm T1,5', tier: 'high', focalMin: 50, focalMax: 50, apertureWide: 1.5, apertureTele: 1.5, apertureMin: 22, minFocus: 0.45, note: 'Optique cinéma : bague de diaphragme progressive, rendu doux.' },
]

export function lensMaxAperture(lens: Lens, focal: number) {
  if (lens.focalMax === lens.focalMin) return lens.apertureWide
  const t = Math.max(0, Math.min(1, (focal - lens.focalMin) / (lens.focalMax - lens.focalMin)))
  return lens.apertureWide + (lens.apertureTele - lens.apertureWide) * t
}

/* ---------------------------------------------------------------- Sources */

export type LightKind = 'flash' | 'continuous'

export interface LightDevice {
  id: string
  brand: string
  name: string
  tier: Tier
  kind: LightKind
  /** Flash : énergie (Ws) — ou nombre guide direct pour les flashs cobra. */
  watts: number
  /** Nombre guide à 100 ISO en mètres avec réflecteur standard (flashs). */
  guideNumber?: number
  /** Continu : éclairement à 1 m avec réflecteur standard (lux, ordre de grandeur). */
  luxAt1m?: number
  /** Plage de réglage de la puissance (IL sous le maximum). */
  rangeStops: number
  kelvinMin: number
  kelvinMax: number
  /** Modificateurs utilisables. */
  modifiers: ModifierId[]
  defaultModifier: ModifierId
  note: string
}

const BOWENS: ModifierId[] = ['reflector', 'softbox', 'octabox', 'stripbox', 'beauty-dish', 'umbrella', 'snoot']

/** Le nombre guide d'un flash de studio suit √Ws (étalonné sur 600 Ws ≈ NG 87). */
export function guideNumberFromWatts(watts: number) {
  return 3.55 * Math.sqrt(watts)
}

export const LIGHT_DEVICES: LightDevice[] = [
  // Flashs
  { id: 'godox-tt600', brand: 'Godox', name: 'TT600 (flash cobra)', tier: 'entry', kind: 'flash', watts: 76, guideNumber: 36, rangeStops: 7, kelvinMin: 5600, kelvinMax: 5600, modifiers: ['bare', 'umbrella', 'softbox', 'stripbox', 'snoot'], defaultModifier: 'bare', note: 'Flash cobra manuel : NG 36 à 35 mm. Vite limité dans une grande boîte à lumière.' },
  { id: 'godox-ad200pro', brand: 'Godox', name: 'AD200Pro', tier: 'mid', kind: 'flash', watts: 200, rangeStops: 8, kelvinMin: 5600, kelvinMax: 5600, modifiers: BOWENS, defaultModifier: 'softbox', note: 'Flash de poche sur batterie, 200 Ws.' },
  { id: 'godox-ad600pro', brand: 'Godox', name: 'AD600Pro', tier: 'mid', kind: 'flash', watts: 600, rangeStops: 9, kelvinMin: 5600, kelvinMax: 5600, modifiers: BOWENS, defaultModifier: 'octabox', note: 'Torche autonome 600 Ws, très répandue en studio et en extérieur.' },
  { id: 'elinchrom-elc500', brand: 'Elinchrom', name: 'ELC 500', tier: 'pro', kind: 'flash', watts: 500, rangeStops: 7, kelvinMin: 5500, kelvinMax: 5500, modifiers: BOWENS, defaultModifier: 'octabox', note: 'Monobloc studio secteur, couleur très constante.' },
  { id: 'profoto-b10x-plus', brand: 'Profoto', name: 'B10X Plus', tier: 'pro', kind: 'flash', watts: 500, rangeStops: 10, kelvinMin: 5600, kelvinMax: 5600, modifiers: BOWENS, defaultModifier: 'softbox', note: 'Flash compact sur batterie, 500 Ws, lampe pilote LED réglable.' },
  { id: 'broncolor-siros-800l', brand: 'Broncolor', name: 'Siros 800 L', tier: 'high', kind: 'flash', watts: 800, rangeStops: 9, kelvinMin: 5500, kelvinMax: 5500, modifiers: BOWENS, defaultModifier: 'octabox', note: 'Torche sur batterie 800 Ws, référence de la mode.' },
  { id: 'profoto-d2-1000', brand: 'Profoto', name: 'D2 1000', tier: 'high', kind: 'flash', watts: 1000, rangeStops: 10, kelvinMin: 5600, kelvinMax: 5600, modifiers: BOWENS, defaultModifier: 'octabox', note: 'Monobloc 1000 Ws ultra rapide : fige le mouvement.' },
  { id: 'profoto-pro11', brand: 'Profoto', name: 'Pro-11 2400', tier: 'high', kind: 'flash', watts: 2400, rangeStops: 12, kelvinMin: 5600, kelvinMax: 5600, modifiers: BOWENS, defaultModifier: 'octabox', note: 'Générateur 2400 Ws : de quoi éclairer un grand plateau à f/16.' },
  // Lumière continue
  { id: 'neewer-660', brand: 'Neewer', name: '660 LED (panneau)', tier: 'entry', kind: 'continuous', watts: 50, luxAt1m: 1100, rangeStops: 6, kelvinMin: 3200, kelvinMax: 5600, modifiers: ['panel'], defaultModifier: 'panel', note: 'Panneau LED bicolore d’entrée de gamme : pratique mais peu puissant.' },
  { id: 'godox-sl60w', brand: 'Godox', name: 'SL60W', tier: 'entry', kind: 'continuous', watts: 60, luxAt1m: 2800, rangeStops: 6, kelvinMin: 5600, kelvinMax: 5600, modifiers: BOWENS, defaultModifier: 'softbox', note: 'LED COB 60 W en monture Bowens : le premier éclairage vidéo de beaucoup.' },
  { id: 'amaran-200x', brand: 'Aputure', name: 'amaran 200x S', tier: 'mid', kind: 'continuous', watts: 200, luxAt1m: 9500, rangeStops: 7, kelvinMin: 2700, kelvinMax: 6500, modifiers: [...BOWENS, 'fresnel'], defaultModifier: 'softbox', note: 'LED COB bicolore 200 W, le standard des vidéastes indépendants.' },
  { id: 'arri-650', brand: 'ARRI', name: '650 Plus (tungstène)', tier: 'mid', kind: 'continuous', watts: 650, luxAt1m: 7000, rangeStops: 5, kelvinMin: 3200, kelvinMax: 3200, modifiers: ['fresnel'], defaultModifier: 'fresnel', note: 'Fresnel tungstène classique, 3200 K, chauffe beaucoup.' },
  { id: 'aputure-600d', brand: 'Aputure', name: 'LS 600d Pro', tier: 'pro', kind: 'continuous', watts: 600, luxAt1m: 28000, rangeStops: 8, kelvinMin: 5600, kelvinMax: 5600, modifiers: [...BOWENS, 'fresnel'], defaultModifier: 'octabox', note: 'LED COB 600 W lumière du jour : remplace une HMI de 1200 W.' },
  { id: 'arri-skypanel-s60', brand: 'ARRI', name: 'SkyPanel S60-C', tier: 'high', kind: 'continuous', watts: 450, luxAt1m: 8000, rangeStops: 8, kelvinMin: 2800, kelvinMax: 10000, modifiers: ['panel'], defaultModifier: 'panel', note: 'Panneau LED couleur de référence sur les tournages, très doux.' },
  { id: 'arri-m18', brand: 'ARRI', name: 'M18 HMI 1800 W', tier: 'high', kind: 'continuous', watts: 1800, luxAt1m: 80000, rangeStops: 3, kelvinMin: 5600, kelvinMax: 5600, modifiers: ['reflector', 'fresnel', 'octabox'], defaultModifier: 'reflector', note: 'Projecteur HMI : simule le soleil à travers une fenêtre.' },
  // Lumière naturelle
  { id: 'window-overcast', brand: 'Lumière naturelle', name: 'Fenêtre, ciel couvert', tier: 'entry', kind: 'continuous', watts: 0, luxAt1m: 4500, rangeStops: 2, kelvinMin: 6500, kelvinMax: 6500, modifiers: ['window'], defaultModifier: 'window', note: 'Gratuit et très doux, mais froid (6500 K) et faible.' },
  { id: 'window-sun', brand: 'Lumière naturelle', name: 'Fenêtre, plein soleil', tier: 'entry', kind: 'continuous', watts: 0, luxAt1m: 30000, rangeStops: 2, kelvinMin: 5200, kelvinMax: 5200, modifiers: ['window'], defaultModifier: 'window', note: 'Soleil direct : puissant et contrasté, la tache de lumière bouge avec l’heure.' },
]

export function device(id: string) {
  return LIGHT_DEVICES.find((item) => item.id === id) ?? LIGHT_DEVICES[4]
}
export function body(id: string) {
  return BODIES.find((item) => item.id === id) ?? BODIES[6]
}
export function lens(id: string) {
  return LENSES.find((item) => item.id === id) ?? LENSES[5]
}

/**
 * Intensité dans l'axe (unités du moteur) d'une source au réglage `power`.
 * `power` va de 10 (pleine puissance) à 10 − rangeStops ; chaque cran = 1 IL.
 * Unités : 1 unité d'éclairement = 125 lux (pour qu'une exposition « juste » soit E × facteur = 2,5).
 */
export function deviceCandela(item: LightDevice, power: number, modifier: ModifierId) {
  const clamped = Math.max(10 - item.rangeStops, Math.min(10, power))
  const efficiency = MODIFIERS[modifier].efficiency
  if (item.kind === 'flash') {
    const gn = item.guideNumber ?? guideNumberFromWatts(item.watts)
    return 2.5 * gn * gn * efficiency * 2 ** (clamped - 10)
  }
  return ((item.luxAt1m ?? 0) / 125) * efficiency * 2 ** (clamped - 10)
}

/** Libellé de puissance comme sur l'appareil : fraction pour les flashs, pourcentage pour le continu. */
export function formatPower(item: LightDevice, power: number) {
  const stops = 10 - power
  if (item.kind === 'continuous') return `${Math.max(1, Math.round(2 ** -stops * 100))} %`
  const whole = Math.floor(stops + 1e-6)
  const tenths = Math.round((stops - whole) * 10)
  const fraction = whole === 0 ? '1/1' : `1/${2 ** whole}`
  return tenths ? `${fraction} −${tenths / 10}`.replace('.', ',') : fraction
}
