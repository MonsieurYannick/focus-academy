// Contenu protégé : le texte des leçons et les quiz ne sont inclus que dans le Worker,
// jamais dans le code envoyé au navigateur. Le serveur les distribue aux comptes autorisés.
import { COURSES } from '../src/courses/catalog'
import type { QuizQuestion } from '../src/courses/types'
import { PHOTO_QUIZZES } from '../src/courses/photo/quizzes'
import { RETOUCHE_QUIZZES } from '../src/courses/retouche/quizzes'
import { ETALONNAGE_QUIZZES } from '../src/courses/etalonnage/quizzes'
import { METIER_QUIZZES } from '../src/courses/metier/quizzes'
import { EVENEMENTIEL_QUIZZES } from '../src/courses/evenementiel/quizzes'
import { FONDAMENTAUX_QUIZZES } from '../src/courses/fondamentaux/quizzes'
import { SMARTPHONE_QUIZZES } from '../src/courses/smartphone/quizzes'
import { MODE_QUIZZES } from '../src/courses/mode/quizzes'
import { PRODUIT_QUIZZES } from '../src/courses/produit/quizzes'
import { VIDEO_QUIZZES } from '../src/courses/video/quizzes'
import { RESEAUX_QUIZZES } from '../src/courses/reseaux/quizzes'
import { MONTAGE_QUIZZES } from '../src/courses/montage/quizzes'
import { DRONE_QUIZZES } from '../src/courses/drone/quizzes'

const bodies = import.meta.glob('../src/courses/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const QUIZZES: Record<string, Record<string, QuizQuestion[]>> = {
  photo: PHOTO_QUIZZES,
  retouche: RETOUCHE_QUIZZES,
  etalonnage: ETALONNAGE_QUIZZES,
  metier: METIER_QUIZZES,
  evenementiel: EVENEMENTIEL_QUIZZES,
  fondamentaux: FONDAMENTAUX_QUIZZES,
  smartphone: SMARTPHONE_QUIZZES,
  mode: MODE_QUIZZES,
  produit: PRODUIT_QUIZZES,
  video: VIDEO_QUIZZES,
  reseaux: RESEAUX_QUIZZES,
  montage: MONTAGE_QUIZZES,
  drone: DRONE_QUIZZES,
}

export function findModule(courseId: string, moduleId: string) {
  const course = COURSES.find((item) => item.id === courseId && item.status === 'available')
  return course?.modules.find((item) => item.id === moduleId) ?? null
}

export function lessonContent(courseId: string, lessonId: string) {
  const course = COURSES.find((item) => item.id === courseId && item.status === 'available')
  const module = course?.modules.find((item) => item.lessons.some((lesson) => lesson.id === lessonId))
  if (!course || !module) return null
  const body = bodies[`../src/courses/${courseId}/${lessonId}.md`] ?? null
  const last = module.lessons[module.lessons.length - 1]?.id === lessonId
  const quiz = last ? QUIZZES[courseId]?.[module.id] : undefined
  // Les bonnes réponses et les explications restent sur le serveur : elles ne sont renvoyées qu'après la correction.
  return { body, moduleId: module.id, quiz: quiz?.map(({ question, choices }) => ({ question, choices })) ?? null }
}

export function gradeQuiz(courseId: string, moduleId: string, answers: unknown) {
  const quiz = QUIZZES[courseId]?.[moduleId]
  if (!quiz || !Array.isArray(answers) || answers.length !== quiz.length) return null
  const results = quiz.map((question, index) => ({ answer: question.answer, explanation: question.explanation, correct: answers[index] === question.answer }))
  return { score: results.filter((item) => item.correct).length, total: quiz.length, results }
}

export const VALID_LESSON_KEYS = new Set(COURSES.flatMap((course) => course.modules.flatMap((module) => module.lessons.map((lesson) => `${course.id}/${lesson.id}`))))
