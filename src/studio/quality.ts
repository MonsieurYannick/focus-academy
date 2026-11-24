/**
 * Niveaux de qualité du rendu. « Très léger » est pensé pour la 3D logicielle (calculée par le
 * processeur, sans carte graphique) : l'image n'est recalculée que lorsqu'un réglage change.
 */
export type Quality = 'lite' | 'eco' | 'standard' | 'ultra'

export interface QualitySpec {
  label: string
  /** Résolution relative à l'écran (plage de pixel ratio). */
  dpr: [number, number]
  shadowSize: number
  /** Nombre maximal de sources qui projettent une ombre (null = toutes). */
  maxShadows: number | null
  shadowBlurSamples: number
  /** Effets d'image : profondeur de champ, halo, grain, vignettage. */
  postEffects: boolean
  depthOfField: boolean
  antialias: boolean
  /** Rendu uniquement quand quelque chose change (au lieu de 60 images/s). */
  onDemand: boolean
  /** Reflets des boîtes à lumière sur le verre et le métal. */
  reflections: boolean
}

export const QUALITY: Record<Quality, QualitySpec> = {
  lite: { label: 'Très léger', dpr: [0.5, 0.6], shadowSize: 512, maxShadows: 1, shadowBlurSamples: 6, postEffects: false, depthOfField: false, antialias: false, onDemand: true, reflections: false },
  eco: { label: 'Éco', dpr: [0.75, 1], shadowSize: 512, maxShadows: 3, shadowBlurSamples: 10, postEffects: true, depthOfField: false, antialias: false, onDemand: false, reflections: true },
  standard: { label: 'Standard', dpr: [1, 1.5], shadowSize: 1024, maxShadows: null, shadowBlurSamples: 20, postEffects: true, depthOfField: true, antialias: true, onDemand: false, reflections: true },
  ultra: { label: 'Ultra', dpr: [1, 2], shadowSize: 2048, maxShadows: null, shadowBlurSamples: 24, postEffects: true, depthOfField: true, antialias: true, onDemand: false, reflections: true },
}

export const QUALITY_ORDER: Quality[] = ['lite', 'eco', 'standard', 'ultra']
