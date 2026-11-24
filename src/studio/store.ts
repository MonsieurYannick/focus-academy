import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { defaultScene, isScene, type Scene } from './model'
import { MISSIONS } from './missions'
import { isFree, missionLocked } from './freeTier'
import { useAccount } from '../account/store'
import { useProgress } from '../courses/progress'

export type ViewMode = 'split' | 'plateau' | 'photo'
import type { Quality } from './quality'
export type { Quality }

export interface Shot {
  id: string
  url: string
  takenAt: number
  caption: string
}

interface StudioState {
  scene: Scene
  past: Scene[]
  future: Scene[]
  selection: string
  view: ViewMode
  quality: Quality
  /** La qualité est réglée automatiquement tant que l'élève ne l'a pas choisie. */
  qualityAuto: boolean
  /** Message affiché quand la qualité a été réduite automatiquement. */
  adaptNote: string
  missionId: string | null
  completed: string[]
  shots: Shot[]
  panel: 'scene' | 'sets' | 'missions' | 'presets'
  gizmo: 'translate' | 'rotate'
  setGizmo: (gizmo: 'translate' | 'rotate') => void
  update: (change: (scene: Scene) => Scene, options?: { coalesce?: string }) => void
  replace: (scene: Scene) => void
  undo: () => void
  redo: () => void
  select: (id: string) => void
  setView: (view: ViewMode) => void
  setQuality: (quality: Quality, auto?: boolean) => void
  /** Réduit la qualité d'un cran si l'affichage est trop lent. */
  degrade: () => void
  setPanel: (panel: StudioState['panel']) => void
  startMission: (id: string | null) => void
  completeMission: (id: string) => void
  addShot: (shot: Shot) => void
  removeShot: (id: string) => void
}

let lastCoalesce = { key: '', at: 0 }

export const useStudio = create<StudioState>()(
  persist(
    (set, get) => ({
      scene: defaultScene(),
      past: [],
      future: [],
      selection: 'subject',
      view: 'split',
      quality: 'standard',
      qualityAuto: true,
      adaptNote: '',
      missionId: null,
      completed: [],
      shots: [],
      panel: 'scene',
      gizmo: 'translate',
      setGizmo: (gizmo) => set({ gizmo }),
      update: (change, options) => {
        const current = get().scene
        const next = change(current)
        if (next === current) return
        const now = performance.now()
        // Les glissements de curseur continus ne créent qu'une seule entrée d'historique.
        const merge = options?.coalesce && lastCoalesce.key === options.coalesce && now - lastCoalesce.at < 800
        lastCoalesce = { key: options?.coalesce ?? '', at: now }
        set((state) => ({ scene: next, past: merge ? state.past : [...state.past.slice(-60), current], future: [] }))
      },
      replace: (scene) => set((state) => ({ scene, past: [...state.past.slice(-60), state.scene], future: [], selection: 'subject' })),
      undo: () => set((state) => {
        const previous = state.past[state.past.length - 1]
        if (!previous) return state
        return { scene: previous, past: state.past.slice(0, -1), future: [state.scene, ...state.future] }
      }),
      redo: () => set((state) => {
        const next = state.future[0]
        if (!next) return state
        return { scene: next, past: [...state.past, state.scene], future: state.future.slice(1) }
      }),
      select: (selection) => set({ selection }),
      setView: (view) => set({ view }),
      setQuality: (quality, auto = false) => set(auto ? { quality } : { quality, qualityAuto: false, adaptNote: '' }),
      degrade: () => {
        const { quality, view, qualityAuto } = get()
        if (!qualityAuto) return
        if (quality === 'ultra') set({ quality: 'standard', adaptNote: 'Qualité réduite automatiquement pour garder la 3D fluide.' })
        else if (quality === 'standard') set({ quality: 'eco', adaptNote: 'Qualité réduite automatiquement pour garder la 3D fluide.' })
        else if (view === 'split') set({ view: 'photo', adaptNote: 'Une seule vue affichée pour garder la 3D fluide.' })
        else if (quality === 'eco') set({ quality: 'lite', adaptNote: 'Passage en qualité « Très léger » pour garder la 3D fluide.' })
      },
      setPanel: (panel) => set({ panel }),
      startMission: (id) => {
        const mission = MISSIONS.find((item) => item.id === id)
        if (!mission || missionLocked(mission.id)) { set({ missionId: null }); return }
        get().replace(mission.setup())
        set({ missionId: id, panel: 'missions' })
      },
      completeMission: (id) => {
        set((state) => (state.completed.includes(id) ? state : { completed: [...state.completed, id] }))
        // Avec un compte, la mission réussie est enregistrée sur le serveur (suivi par l'école).
        if (useAccount.getState().user) useProgress.getState().saveMission(id)
      },
      addShot: (shot) => set((state) => ({ shots: [shot, ...state.shots].slice(0, 24) })),
      removeShot: (id) => set((state) => {
        const shot = state.shots.find((item) => item.id === id)
        if (shot) URL.revokeObjectURL(shot.url)
        return { shots: state.shots.filter((item) => item.id !== id) }
      }),
    }),
    {
      name: 'focus-studio-v3',
      // Version gratuite : pas de sauvegarde de scène (rien n'est lu ni écrit).
      storage: createJSONStorage(() => ({
        getItem: (name) => (isFree() ? null : localStorage.getItem(name)),
        setItem: (name, value) => { if (!isFree()) localStorage.setItem(name, value) },
        removeItem: (name) => localStorage.removeItem(name),
      })),
      partialize: (state) => ({ scene: state.scene, quality: state.quality, qualityAuto: state.qualityAuto, view: state.view, completed: state.completed, missionId: state.missionId }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<StudioState> | undefined
        return {
          ...current,
          ...saved,
          scene: saved?.scene && isScene(saved.scene) ? saved.scene : current.scene,
          completed: Array.isArray(saved?.completed) ? saved.completed.filter((id) => typeof id === 'string') : [],
        }
      },
    },
  ),
)
