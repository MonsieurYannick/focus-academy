// Version gratuite du studio (visiteurs et comptes sans accès) : de quoi découvrir, pas de quoi tout faire.
// Ces verrous sont appliqués dans le navigateur : ils freinent, ils ne protègent pas comme le serveur
// protège les cours. Ils ne concernent ni les élèves inscrits ni l'administration.
import type { Tier } from '../lib/gear'
import { useAccount, fullAccess } from '../account/store'

/** Les deux premières missions (chapitre « Exposition », niveau débutant). */
export const FREE_MISSIONS = new Set(['meter-basics', 'inverse-square'])
/** Le décor de portrait de base. */
export const FREE_SETS = new Set(['cyclo'])
/** Matériel d'entrée de gamme et intermédiaire ; professionnel et haut de gamme réservés. */
export const FREE_TIERS = new Set<Tier>(['entry', 'mid'])

export const isFree = () => !fullAccess()

export function missionLocked(id: string) {
  return isFree() && !FREE_MISSIONS.has(id)
}

export function setLocked(id: string) {
  return isFree() && !FREE_SETS.has(id)
}

export function gearLocked(tier: Tier) {
  return isFree() && !FREE_TIERS.has(tier)
}

/** À utiliser dans les composants : se met à jour à la connexion. */
export function useFreeTier() {
  return !useAccount((state) => state.user?.full)
}

export const WATERMARK = 'FOCUS Academy · version gratuite'

/** Copie de la photo avec un filigrane, pour la version gratuite. */
export function watermarked(source: HTMLCanvasElement) {
  const canvas = document.createElement('canvas')
  canvas.width = source.width
  canvas.height = source.height
  const context = canvas.getContext('2d')
  if (!context) return source
  context.drawImage(source, 0, 0)
  const size = Math.max(14, Math.round(canvas.width / 22))
  context.save()
  context.translate(canvas.width / 2, canvas.height / 2)
  context.rotate(-Math.atan2(canvas.height, canvas.width))
  context.font = `600 ${size}px "Inter Tight", system-ui, sans-serif`
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = 'rgba(255, 255, 255, 0.28)'
  context.strokeStyle = 'rgba(0, 0, 0, 0.22)'
  context.lineWidth = Math.max(1, size / 18)
  for (const offset of [-1.6, 0, 1.6]) {
    context.strokeText(WATERMARK, 0, offset * size * 2.4)
    context.fillText(WATERMARK, 0, offset * size * 2.4)
  }
  context.restore()
  return canvas
}
