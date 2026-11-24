/**
 * Personnages réalistes : Microsoft Rocketbox (licence MIT, © 2020 Microsoft).
 * Voir public/assets/people/LICENSE-Rocketbox.txt.
 */

export interface Person {
  id: string
  name: string
  gender: 'f' | 'm'
  /** Taille approximative (m), utilisée pour placer le regard. */
  height: number
  description: string
}

export const PEOPLE: Person[] = [
  { id: 'Female_Adult_01', name: 'Léa', gender: 'f', height: 1.68, description: 'Blonde, chemise rose, jean' },
  { id: 'Female_Adult_03', name: 'Mei', gender: 'f', height: 1.62, description: 'Cheveux noirs, top violet' },
  { id: 'Female_Adult_05', name: 'Sofia', gender: 'f', height: 1.66, description: 'Veste rose poudré, chemisier' },
  { id: 'Female_Party_02', name: 'Aïcha', gender: 'f', height: 1.67, description: 'Cheveux bouclés, robe imprimée' },
  { id: 'Female_Adult_09', name: 'Hélène', gender: 'f', height: 1.63, description: 'Cinquantaine, gilet gris' },
  { id: 'Chef_Female_01', name: 'Camille (cheffe)', gender: 'f', height: 1.66, description: 'Tenue de cuisine' },
  { id: 'Male_Adult_04', name: 'Malik', gender: 'm', height: 1.8, description: 'Cheveux afro, sweat à capuche' },
  { id: 'Male_Adult_12', name: 'Kwame', gender: 'm', height: 1.82, description: 'Veste en jean, t-shirt blanc' },
  { id: 'Male_Adult_09', name: 'Kenji', gender: 'm', height: 1.74, description: 'Cheveux longs, t-shirt noir' },
  { id: 'Male_Adult_17', name: 'Arjun', gender: 'm', height: 1.76, description: 'Sweat bleu et blanc' },
  { id: 'Male_Adult_07', name: 'Thomas', gender: 'm', height: 1.8, description: 'Blazer, chemise' },
  { id: 'Male_Adult_03', name: 'Bernard', gender: 'm', height: 1.75, description: 'Soixantaine, veste en tweed' },
]

export function person(id: string) {
  return PEOPLE.find((item) => item.id === id) ?? PEOPLE[0]
}

export interface PoseInfo {
  id: string
  label: string
  /** Assis : un siège est ajouté sous le personnage. */
  seat: 'none' | 'chair' | 'table'
}

/** Poses extraites des animations Rocketbox (scripts/bake-poses.mjs). */
export const POSES: PoseInfo[] = [
  { id: 'f_idle_neutral_01', label: 'Debout, détendue', seat: 'none' },
  { id: 'f_idle_neutral_04', label: 'Debout, appui sur une jambe', seat: 'none' },
  { id: 'm_idle_neutral_01', label: 'Debout, neutre', seat: 'none' },
  { id: 'm_idle_neutral_03', label: 'Debout, assuré', seat: 'none' },
  { id: 'f_idle_touch_hair_01', label: 'Main dans les cheveux', seat: 'none' },
  { id: 'f_idle_touch_face_01', label: 'Main au visage', seat: 'none' },
  { id: 'f_hold_bag_idle_01', label: 'Tenant un sac', seat: 'none' },
  { id: 'm_hold_bag_idle', label: 'Tenant un sac (homme)', seat: 'none' },
  { id: 'f_cell_phone_textmessage', label: 'Écrit sur son téléphone', seat: 'none' },
  { id: 'm_cell_phone_talk_01', label: 'Au téléphone', seat: 'none' },
  { id: 'f_headphones_idle', label: 'Avec un casque audio', seat: 'none' },
  { id: 'm_headphones_idle', label: 'Avec un casque audio (homme)', seat: 'none' },
  { id: 'f_gestic_talk_neutral_01', label: 'Parle avec les mains', seat: 'none' },
  { id: 'm_gestic_talk_neutral_01', label: 'Explique, gestuelle', seat: 'none' },
  { id: 'f_sit_chair_idle_relaxed_01', label: 'Assise, détendue', seat: 'chair' },
  { id: 'm_sit_chair_idle_relaxed_01', label: 'Assis, détendu', seat: 'chair' },
  { id: 'f_sit_table_idle_neutral_01', label: 'Assise à une table', seat: 'table' },
  { id: 'm_sit_table_idle_neutral_01', label: 'Assis à une table', seat: 'table' },
]

export function poseInfo(id: string) {
  return POSES.find((item) => item.id === id) ?? POSES[0]
}

export function defaultPoseFor(personId: string) {
  return person(personId).gender === 'f' ? 'f_idle_neutral_04' : 'm_idle_neutral_03'
}

/** Hauteur des yeux selon la personne et la pose (m). */
export function eyeHeight(personId: string, poseId: string) {
  const standing = person(personId).height * 0.935
  return poseInfo(poseId).seat === 'none' ? standing : standing - 0.32
}
