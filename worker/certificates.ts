// Certificats de fin de parcours : demande par l'élève, validation du projet par l'administration, vérification publique.
import { COURSES } from '../src/courses/catalog'
import type { Course } from '../src/courses/types'
import { QUIZ_PASS } from '../src/courses/types'
import { HttpError, now, text } from './http'
import { randomHex } from './crypto'
import type { UserRow } from './auth'

export interface CertificateRow {
  code: string
  user_id: string
  course_id: string
  course_title: string
  hours: number
  student_name: string
  status: 'requested' | 'issued' | 'refused' | 'revoked'
  project_url: string
  project_note: string
  admin_note: string
  requested_at: number
  decided_at: number | null
}

export interface Eligibility {
  courseId: string
  lessonsDone: number
  lessonsTotal: number
  quizzesPassed: number
  quizzesTotal: number
  eligible: boolean
}

/** Calcul pur (testé) : toutes les leçons lues et tous les quiz réussis. */
export function evaluate(course: Course, rows: { kind: string; key: string; value: string }[]): Eligibility {
  const lessonKeys = new Set(rows.filter((row) => row.kind === 'lesson').map((row) => row.key))
  const quizzes = new Map(rows.filter((row) => row.kind === 'quiz').map((row) => [row.key, JSON.parse(row.value) as { score: number; total: number }]))
  const modules = course.modules.filter((module) => module.lessons.length > 0)
  const lessons = modules.flatMap((module) => module.lessons.map((lesson) => `${course.id}/${lesson.id}`))
  const lessonsDone = lessons.filter((key) => lessonKeys.has(key)).length
  const quizzesPassed = modules.filter((module) => {
    const quiz = quizzes.get(`${course.id}/${module.id}`)
    return !!quiz && quiz.total > 0 && quiz.score / quiz.total >= QUIZ_PASS
  }).length
  return {
    courseId: course.id,
    lessonsDone,
    lessonsTotal: lessons.length,
    quizzesPassed,
    quizzesTotal: modules.length,
    eligible: lessons.length > 0 && lessonsDone === lessons.length && quizzesPassed === modules.length,
  }
}

const availableCourse = (courseId: string) => COURSES.find((item) => item.id === courseId && item.status === 'available' && !item.reference) ?? null

async function progressRows(env: Env, userId: string) {
  const result = await env.DB.prepare("SELECT kind, key, value FROM progress WHERE user_id = ? AND kind IN ('lesson', 'quiz')").bind(userId).all<{ kind: string; key: string; value: string }>()
  return result.results
}

/** Code lisible et difficile à deviner : FA-XXXXXX-XXXXXX (48 bits aléatoires). */
export function certificateCode() {
  const hex = randomHex(6).toUpperCase()
  return `FA-${hex.slice(0, 6)}-${hex.slice(6, 12)}`
}

const publicFields = (row: CertificateRow) => ({
  code: row.code, courseId: row.course_id, courseTitle: row.course_title, hours: row.hours, studentName: row.student_name,
  status: row.status, projectUrl: row.project_url, projectNote: row.project_note, adminNote: row.admin_note,
  requestedAt: row.requested_at, decidedAt: row.decided_at,
})

export async function myCertificates(env: Env, user: UserRow) {
  const rows = await progressRows(env, user.id)
  const certificates = await env.DB.prepare('SELECT * FROM certificates WHERE user_id = ?').bind(user.id).all<CertificateRow>()
  const byCourse = new Map(certificates.results.map((row) => [row.course_id, row]))
  return COURSES.filter((course) => course.status === 'available' && !course.reference).map((course) => {
    const certificate = byCourse.get(course.id)
    return { courseId: course.id, courseTitle: course.title, hours: course.hours, eligibility: evaluate(course, rows), certificate: certificate ? publicFields(certificate) : null }
  })
}

export async function requestCertificate(env: Env, user: UserRow, courseId: string, input: Record<string, unknown>) {
  const course = availableCourse(courseId)
  if (!course) throw new HttpError(404, 'Parcours introuvable.')
  const studentName = text(input.studentName, 100)
  const projectUrl = text(input.projectUrl, 500)
  const projectNote = text(input.projectNote, 2000)
  if (studentName.length < 3) throw new HttpError(400, 'Indiquez votre nom complet tel qu’il doit figurer sur le certificat.')
  if (projectUrl && !/^https:\/\/[^\s]+$/i.test(projectUrl)) throw new HttpError(400, 'Le lien du projet doit commencer par https://')
  if (!projectUrl && projectNote.length < 20) throw new HttpError(400, 'Donnez le lien de votre projet final ou décrivez-le (au moins 20 caractères).')
  const eligibility = evaluate(course, await progressRows(env, user.id))
  if (!eligibility.eligible) throw new HttpError(400, 'Terminez d’abord toutes les leçons et réussissez tous les quiz du parcours.')

  const existing = await env.DB.prepare('SELECT * FROM certificates WHERE user_id = ? AND course_id = ?').bind(user.id, course.id).first<CertificateRow>()
  if (existing?.status === 'issued') throw new HttpError(400, 'Votre certificat pour ce parcours est déjà délivré.')
  if (existing?.status === 'revoked') throw new HttpError(400, 'Ce certificat a été retiré. Contactez l’école.')
  if (existing) {
    // Nouvelle demande après un refus, ou mise à jour d'une demande en attente.
    await env.DB.prepare("UPDATE certificates SET student_name = ?, project_url = ?, project_note = ?, status = 'requested', course_title = ?, hours = ?, requested_at = ?, decided_at = NULL WHERE code = ?")
      .bind(studentName, projectUrl, projectNote, course.title, course.hours, now(), existing.code).run()
    return existing.code
  }
  const code = certificateCode()
  await env.DB.prepare("INSERT INTO certificates (code, user_id, course_id, course_title, hours, student_name, status, project_url, project_note, requested_at) VALUES (?, ?, ?, ?, ?, ?, 'requested', ?, ?, ?)")
    .bind(code, user.id, course.id, course.title, course.hours, studentName, projectUrl, projectNote, now()).run()
  return code
}

export async function adminCertificates(env: Env) {
  const rows = await env.DB.prepare('SELECT certificates.*, users.email, users.name AS account_name FROM certificates JOIN users ON users.id = certificates.user_id ORDER BY certificates.requested_at DESC LIMIT 1000')
    .all<CertificateRow & { email: string; account_name: string }>()
  return rows.results.map((row) => ({ ...publicFields(row), email: row.email, accountName: row.account_name }))
}

export async function decideCertificate(env: Env, code: string, input: Record<string, unknown>) {
  const decision = text(input.decision, 10)
  const note = text(input.note, 1000)
  const status = decision === 'issue' ? 'issued' : decision === 'refuse' ? 'refused' : decision === 'revoke' ? 'revoked' : null
  if (!status) throw new HttpError(400, 'Décision invalide.')
  const row = await env.DB.prepare('SELECT * FROM certificates WHERE code = ?').bind(code).first<CertificateRow>()
  if (!row) throw new HttpError(404, 'Certificat introuvable.')
  if (status === 'revoked' && row.status !== 'issued') throw new HttpError(400, 'Seul un certificat délivré peut être retiré.')
  if (status !== 'revoked' && row.status !== 'requested') throw new HttpError(400, 'Cette demande a déjà été traitée.')
  if (status === 'refused' && note.length < 5) throw new HttpError(400, 'Expliquez à l’élève ce qu’il doit améliorer.')
  if (status === 'issued') {
    // Les conditions sont revérifiées au moment de délivrer.
    const course = availableCourse(row.course_id)
    if (!course || !evaluate(course, await progressRows(env, row.user_id)).eligible) throw new HttpError(400, 'L’élève ne remplit plus les conditions (leçons ou quiz).')
  }
  await env.DB.prepare('UPDATE certificates SET status = ?, admin_note = ?, decided_at = ? WHERE code = ?').bind(status, note, now(), code).run()
}

/** Vérification publique : seuls les certificats délivrés ou retirés sont visibles, sans donnée personnelle autre que le nom imprimé. */
export async function verifyCertificate(env: Env, code: string) {
  const row = await env.DB.prepare("SELECT * FROM certificates WHERE code = ? AND status IN ('issued', 'revoked')").bind(code).first<CertificateRow>()
  if (!row) return null
  return { code: row.code, studentName: row.student_name, courseTitle: row.course_title, hours: row.hours, status: row.status, issuedAt: row.decided_at }
}
