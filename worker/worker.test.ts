import { describe, expect, it } from 'vitest'
import { hashPassword, hmacSha512, inviteCode, randomHex, safeEqual, temporaryPassword } from './crypto'
import { gradeQuiz, lessonContent, QUIZZES } from './content'
import { COURSES } from '../src/courses/catalog'
import { hasFullAccess, validEmail } from './auth'

describe('mots de passe et secrets', () => {
  it('le même mot de passe et le même sel donnent la même empreinte ; un autre sel, une autre', async () => {
    const salt = randomHex(16)
    const a = await hashPassword('photo-studio-2026', salt, 1000)
    expect(a).toMatch(/^[0-9a-f]{64}$/)
    expect(await hashPassword('photo-studio-2026', salt, 1000)).toBe(a)
    expect(await hashPassword('photo-studio-2026', randomHex(16), 1000)).not.toBe(a)
    expect(await hashPassword('photo-studio-2027', salt, 1000)).not.toBe(a)
  })

  it('comparaison sûre', () => {
    expect(safeEqual('abc', 'abc')).toBe(true)
    expect(safeEqual('abc', 'abd')).toBe(false)
    expect(safeEqual('abc', 'abcd')).toBe(false)
  })

  it('codes d’invitation lisibles et mots de passe provisoires', () => {
    for (let i = 0; i < 50; i++) {
      expect(inviteCode()).toMatch(/^[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/)
      expect(temporaryPassword()).toMatch(/^[A-HJKMNP-Z2-9]{10}$/)
    }
  })

  it('signature HMAC-SHA512 (vecteur de test RFC 4231, cas 2)', async () => {
    expect(await hmacSha512('Jefe', 'what do ya want for nothing?')).toBe('164b7a7bfcf819e2e395fbe73b56e0a387bd64222e831fd610270cd7ea2505549758bf75c05a994a6d034f65f8f0e6fdcaeab1a34d4a6b4b636e070a38bce737')
  })
})

describe('contenu protégé', () => {
  it('une leçon de fin de module envoie le quiz sans les réponses ni les explications', () => {
    const content = lessonContent('photo', 'triangle')
    expect(content?.body?.length).toBeGreaterThan(1500)
    const last = lessonContent('photo', 'flash-continu')
    expect(last?.quiz?.length).toBeGreaterThanOrEqual(4)
    for (const question of last!.quiz!) expect(Object.keys(question).sort()).toEqual(['choices', 'question'])
    expect(content?.quiz).toBeNull()
  })

  it('leçon ou parcours inconnus', () => {
    expect(lessonContent('photo', 'inexistante')).toBeNull()
    expect(lessonContent('parcours-inconnu', 'grammaire')).toBeNull()
    // Un parcours « bientôt » (status 'soon') ne sert aucune leçon.
    expect(COURSES.filter((course) => course.status === 'soon').every((course) => course.modules.every((module) => module.lessons.every((lesson) => lessonContent(course.id, lesson.id) === null)))).toBe(true)
  })

  it('correction du quiz par le serveur', () => {
    const quiz = QUIZZES.photo.exposition
    const perfect = gradeQuiz('photo', 'exposition', quiz.map((question) => question.answer))
    expect(perfect?.score).toBe(quiz.length)
    const wrong = gradeQuiz('photo', 'exposition', quiz.map((question) => (question.answer + 1) % question.choices.length))
    expect(wrong?.score).toBe(0)
    expect(wrong?.results[0].explanation.length).toBeGreaterThan(20)
    expect(gradeQuiz('photo', 'exposition', [0])).toBeNull()
    expect(gradeQuiz('photo', 'exposition', 'tout')).toBeNull()
  })
})

describe('comptes', () => {
  it('accès complet : administration ou tout accès autre que « none »', () => {
    expect(hasFullAccess({ role: 'student', access: 'none' })).toBe(false)
    expect(hasFullAccess({ role: 'student', access: 'invited' })).toBe(true)
    expect(hasFullAccess({ role: 'student', access: 'paid' })).toBe(true)
    expect(hasFullAccess({ role: 'student', access: 'manual' })).toBe(true)
    expect(hasFullAccess({ role: 'admin', access: 'none' })).toBe(true)
  })

  it('adresses e-mail', () => {
    expect(validEmail('awa.kone@exemple.ci')).toBe(true)
    expect(validEmail('awa@exemple')).toBe(false)
    expect(validEmail('awa exemple.ci')).toBe(false)
  })
})
