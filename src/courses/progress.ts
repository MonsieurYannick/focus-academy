import { create } from 'zustand'
import { api } from '../account/api'

// La progression vit sur le serveur (table `progress`), liée au compte de l'élève.
// Ce store n'en garde qu'une copie pour l'affichage ; chaque action est envoyée au serveur.

export interface QuizResult { score: number; total: number; at: number }

export interface ProgressData {
  /** Leçons terminées : clé « cours/leçon ». */
  lessons: Record<string, number>
  /** Meilleur résultat par quiz : clé « cours/module ». Calculé par le serveur. */
  quizzes: Record<string, QuizResult>
  /** Cases cochées dans les exercices : clé « cours/leçon#n ». */
  checks: Record<string, boolean>
  /** Missions du studio réussies. */
  missions: Record<string, number>
  /** Dernière leçon ouverte, pour « Reprendre ». */
  last: { course: string; lesson: string } | null
}

interface ProgressState extends ProgressData {
  loaded: boolean
  /** Dernière erreur d'enregistrement, affichée discrètement. */
  saveError: string
  load: () => Promise<void>
  clear: () => void
  completeLesson: (course: string, lesson: string, done: boolean) => void
  setQuiz: (course: string, module: string, result: QuizResult) => void
  toggleCheck: (key: string) => void
  visit: (course: string, lesson: string) => void
  saveMission: (id: string) => void
}

const EMPTY: ProgressData = { lessons: {}, quizzes: {}, checks: {}, missions: {}, last: null }
const LEGACY_KEY = 'focus-progress-v1'

function send(kind: string, key: string, value: unknown) {
  api('/api/progress', { body: { kind, key, value } })
    .then(() => useProgress.setState({ saveError: '' }))
    .catch((error: Error) => useProgress.setState({ saveError: error.message }))
}

/** Reprend une seule fois la progression enregistrée dans le navigateur avant l'arrivée des comptes. */
async function importLegacy() {
  let legacy: { state?: { lessons?: Record<string, number>; checks?: Record<string, boolean> } } | null = null
  let missions: string[] = []
  try {
    legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) ?? 'null')
    const studio = JSON.parse(localStorage.getItem('focus-studio-v3') ?? 'null') as { state?: { completed?: unknown } } | null
    if (Array.isArray(studio?.state?.completed)) missions = studio.state.completed.filter((id): id is string => typeof id === 'string')
  } catch { return false }
  if (!legacy?.state && !missions.length) return false
  const result = await api<{ imported: number }>('/api/progress/import', { body: { lessons: legacy?.state?.lessons ?? {}, checks: legacy?.state?.checks ?? {}, missions } })
  try { localStorage.removeItem(LEGACY_KEY) } catch { /* stockage indisponible */ }
  return result.imported > 0
}

export const useProgress = create<ProgressState>()((set, get) => ({
  ...EMPTY,
  loaded: false,
  saveError: '',
  load: async () => {
    let data = await api<ProgressData>('/api/progress')
    const empty = !Object.keys(data.lessons).length && !Object.keys(data.missions).length && !Object.keys(data.checks).length
    if (empty && await importLegacy().catch(() => false)) data = await api<ProgressData>('/api/progress')
    set({ ...data, loaded: true })
  },
  clear: () => set({ ...EMPTY, loaded: false }),
  completeLesson: (course, lesson, done) => {
    const key = `${course}/${lesson}`
    const lessons = { ...get().lessons }
    if (done) lessons[key] = Date.now()
    else delete lessons[key]
    set({ lessons })
    send('lesson', key, done ? true : null)
  },
  setQuiz: (course, module, result) => {
    const key = `${course}/${module}`
    const previous = get().quizzes[key]
    if (previous && previous.score / previous.total >= result.score / result.total) return
    set({ quizzes: { ...get().quizzes, [key]: result } })
  },
  toggleCheck: (key) => {
    const on = !get().checks[key]
    set({ checks: { ...get().checks, [key]: on } })
    send('check', key, on ? true : null)
  },
  visit: (course, lesson) => {
    const last = get().last
    if (last?.course === course && last.lesson === lesson) return
    set({ last: { course, lesson } })
    send('last', 'last', { course, lesson })
  },
  saveMission: (id) => {
    if (get().missions[id]) return
    set({ missions: { ...get().missions, [id]: Date.now() } })
    send('mission', id, true)
  },
}))

export { QUIZ_PASS } from './types'
