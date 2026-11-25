import { describe, expect, it } from 'vitest'
import { COURSES } from '../src/courses/catalog'
import { QUIZ_PASS } from '../src/courses/types'
import { certificateCode, evaluate } from './certificates'

const course = COURSES.find((item) => item.id === 'drone')!
const modules = course.modules.filter((module) => module.lessons.length > 0)
const allLessons = modules.flatMap((module) => module.lessons.map((lesson) => ({ kind: 'lesson', key: `${course.id}/${lesson.id}`, value: '1' })))
const quiz = (moduleId: string, score: number, total: number) => ({ kind: 'quiz', key: `${course.id}/${moduleId}`, value: JSON.stringify({ score, total }) })

describe('certificats', () => {
  it('rien de fait : non éligible', () => {
    const result = evaluate(course, [])
    expect(result.eligible).toBe(false)
    expect(result.lessonsTotal).toBeGreaterThan(0)
    expect(result.quizzesTotal).toBe(modules.length)
  })

  it('toutes les leçons sans les quiz : non éligible', () => {
    expect(evaluate(course, allLessons).eligible).toBe(false)
  })

  it('leçons + quiz réussis : éligible', () => {
    const rows = [...allLessons, ...modules.map((module) => quiz(module.id, 10, 10))]
    expect(evaluate(course, rows).eligible).toBe(true)
  })

  it('un quiz sous le seuil bloque', () => {
    const below = Math.ceil(QUIZ_PASS * 10) - 1
    const rows = [...allLessons, ...modules.map((module, index) => quiz(module.id, index === 0 ? below : 10, 10))]
    expect(evaluate(course, rows).eligible).toBe(false)
  })

  it('une leçon manquante bloque, et les leçons d’autres parcours ne comptent pas', () => {
    const rows = [...allLessons.slice(1), { kind: 'lesson', key: 'photo/methode', value: '1' }, ...modules.map((module) => quiz(module.id, 10, 10))]
    expect(evaluate(course, rows).eligible).toBe(false)
  })

  it('code de vérification au bon format', () => {
    const codes = new Set(Array.from({ length: 50 }, certificateCode))
    for (const code of codes) expect(code).toMatch(/^FA-[0-9A-F]{6}-[0-9A-F]{6}$/)
    expect(codes.size).toBe(50)
  })
})
