/**
 * Objets du plateau.
 * - Modèles Poly Haven (CC0, domaine public) : public/assets/props/<id>/
 * - Objets modélisés dans le code (produits, accessoires de studio).
 * Les dimensions des modèles Poly Haven viennent de scripts/measure-props.mjs.
 */
import measured from './measured.json'

export type PropCategory = 'Studio' | 'Produits' | 'Food' | 'Mobilier' | 'Décoration'

export interface BouncePanel {
  /** Surface (m²), réflectance, gain directionnel, hauteur du centre (m). */
  area: number
  albedo: number
  gain: number
  height: number
}

export interface PropDef {
  id: string
  label: string
  category: PropCategory
  source: 'polyhaven' | 'procedural'
  /** Largeur, hauteur, profondeur (m). */
  size: [number, number, number]
  /** Décalage vertical pour poser le modèle au sol (m). */
  baseY: number
  /** Peut être le sujet d'un packshot. */
  product: boolean
  /** Surface sur laquelle poser d'autres objets (hauteur du plateau, m). */
  surface?: number
  bounce?: BouncePanel
  file?: string
}

type Measured = Record<string, { file: string; size: [number, number, number]; minY: number }>
const sizes = measured as unknown as Measured

function polyhaven(id: string, label: string, category: PropCategory, options: { product?: boolean; surface?: number } = {}): PropDef {
  const info = sizes[id]
  return {
    id, label, category, source: 'polyhaven',
    size: info?.size ?? [0.3, 0.3, 0.3],
    baseY: info ? -info.minY : 0,
    product: options.product ?? false,
    surface: options.surface,
    file: info ? `/assets/props/${id}/${info.file}` : undefined,
  }
}

function procedural(id: string, label: string, category: PropCategory, size: [number, number, number], options: Partial<PropDef> = {}): PropDef {
  return { id, label, category, source: 'procedural', size, baseY: 0, product: false, ...options }
}

export const PROPS: PropDef[] = [
  // Studio
  procedural('v-flat', 'V-flat blanc', 'Studio', [1.2, 2, 0.6], { bounce: { area: 2.4, albedo: 0.85, gain: 1, height: 1 } }),
  procedural('reflector-panel', 'Réflecteur argent 1 m', 'Studio', [1, 1.45, 0.1], { bounce: { area: 0.78, albedo: 0.9, gain: 2.2, height: 0.95 } }),
  procedural('reflector-gold', 'Réflecteur doré 1 m', 'Studio', [1, 1.45, 0.1], { bounce: { area: 0.78, albedo: 0.75, gain: 2, height: 0.95 } }),
  procedural('apple-box', 'Apple box', 'Studio', [0.5, 0.2, 0.3], { surface: 0.2 }),
  procedural('stool', 'Tabouret', 'Studio', [0.4, 0.62, 0.4], { surface: 0.62 }),
  procedural('plinth-cube', 'Socle cube blanc', 'Studio', [0.4, 0.9, 0.4], { surface: 0.9 }),
  procedural('plinth-round', 'Socle rond noir', 'Studio', [0.36, 0.8, 0.36], { surface: 0.8 }),
  procedural('acrylic-block', 'Bloc acrylique', 'Studio', [0.2, 0.06, 0.2], { surface: 0.06 }),
  procedural('studio-table', 'Table de packshot', 'Studio', [1.2, 0.78, 0.8], { surface: 0.78 }),
  // Produits (modélisés)
  procedural('perfume', 'Flacon de parfum', 'Produits', [0.075, 0.13, 0.05], { product: true }),
  procedural('soda-can', 'Canette', 'Produits', [0.066, 0.122, 0.066], { product: true }),
  procedural('cosmetic-jar', 'Pot de crème', 'Produits', [0.085, 0.065, 0.085], { product: true }),
  procedural('lipstick', 'Rouge à lèvres', 'Produits', [0.022, 0.085, 0.022], { product: true }),
  procedural('smartphone', 'Smartphone', 'Produits', [0.075, 0.16, 0.07], { product: true }),
  procedural('headphones', 'Casque audio', 'Produits', [0.18, 0.21, 0.09], { product: true }),
  procedural('sneaker', 'Basket', 'Produits', [0.11, 0.12, 0.29], { product: true }),
  // Produits (Poly Haven)
  polyhaven('Camera_01', 'Appareil photo argentique', 'Produits', { product: true }),
  polyhaven('digital_wrist_watch', 'Montre', 'Produits', { product: true }),
  polyhaven('wine_bottles_01', 'Bouteilles de vin', 'Produits', { product: true }),
  polyhaven('boombox', 'Radiocassette', 'Produits', { product: true }),
  polyhaven('ceramic_vase_01', 'Vase en céramique', 'Produits', { product: true }),
  polyhaven('marble_bust_01', 'Buste en marbre', 'Produits', { product: true }),
  // Food
  polyhaven('strawberry_chocolate_cake', 'Gâteau fraise-chocolat', 'Food', { product: true }),
  polyhaven('croissant', 'Croissant', 'Food', { product: true }),
  polyhaven('food_apple_01', 'Pomme', 'Food', { product: true }),
  polyhaven('lemon', 'Citron', 'Food', { product: true }),
  polyhaven('bananas', 'Bananes', 'Food', { product: true }),
  polyhaven('tea_set_01', 'Service à thé', 'Food', { product: true }),
  polyhaven('wooden_bowl_01', 'Bol en bois', 'Food', { product: true }),
  polyhaven('wooden_cutting_board', 'Planche à découper', 'Food', { product: true }),
  // Mobilier
  polyhaven('Sofa_01', 'Canapé', 'Mobilier', { surface: 0.45 }),
  polyhaven('mid_century_lounge_chair', 'Fauteuil lounge', 'Mobilier', { surface: 0.42 }),
  polyhaven('bar_chair_round_01', 'Chaise de bar', 'Mobilier', { surface: 0.75 }),
  polyhaven('modern_coffee_table_01', 'Table basse', 'Mobilier'),
  polyhaven('side_table_01', 'Table d’appoint', 'Mobilier'),
  polyhaven('round_wooden_table_01', 'Table ronde en bois', 'Mobilier'),
  // Décoration
  polyhaven('potted_plant_02', 'Plante en pot', 'Décoration'),
  polyhaven('throw_pillows_01', 'Coussins', 'Décoration'),
  polyhaven('standing_picture_frame_01', 'Cadre photo', 'Décoration'),
  polyhaven('desk_lamp_arm_01', 'Lampe d’architecte', 'Décoration'),
  polyhaven('industrial_pipe_lamp', 'Lampe industrielle', 'Décoration'),
]

for (const item of PROPS) {
  if (item.source === 'polyhaven' && item.surface === undefined && ['modern_coffee_table_01', 'side_table_01', 'round_wooden_table_01'].includes(item.id)) {
    item.surface = item.size[1]
  }
}

export function prop(id: string): PropDef {
  return PROPS.find((item) => item.id === id) ?? PROPS[9]
}

export const PROP_CATEGORIES: PropCategory[] = ['Studio', 'Produits', 'Food', 'Mobilier', 'Décoration']
