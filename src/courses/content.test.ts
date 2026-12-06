import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { COURSES } from './catalog'
import { MISSIONS } from '../studio/missions'
import { SETS } from '../studio/sets'
import { PORTRAITS } from '../labs/portraits'
import { CHALLENGES } from '../labs/challenges'
import { QUIZZES } from '../../worker/content'
import { SOFTWARE } from './software'

const mediaSlots = new Map<string, string>()

const WIDGETS = ['equivalences', 'carre-inverse', 'ratio', 'balance-blancs', 'taille-apparente', 'profondeur']
const read = (courseId: string, lessonId: string) => readFileSync(join(__dirname, courseId, `${lessonId}.md`), 'utf8')

describe('contenu des parcours', () => {
  for (const course of COURSES.filter((item) => item.status === 'available')) {
    for (const module of course.modules) {
      it(`${course.id}/${module.id} : leçons rédigées et liens valides`, () => {
        expect(module.lessons.length).toBeGreaterThan(0)
        for (const lesson of module.lessons) {
          const body = read(course.id, lesson.id)
          expect(body.length).toBeGreaterThan(1500)
          for (const [, tool, portrait] of body.matchAll(/::labo\{outil="([^"]+)" portrait="([^"]+)"\}/g)) {
            expect(['frequences', 'correcteur', 'dodge-burn', 'comparer']).toContain(tool)
            expect(PORTRAITS.map((item) => item.id)).toContain(portrait)
          }
          for (const [, attributes] of body.matchAll(/::labocouleur\{([^}]*)\}/g)) {
            const defi = attributes.match(/defi="([^"]+)"/)?.[1]
            if (defi) expect(CHALLENGES.map((item) => item.id)).toContain(defi)
            const image = attributes.match(/image="([^"]+)"/)?.[1]
            if (image) expect([...PORTRAITS.map((item) => item.id), 'lifestyle', 'food', 'interview']).toContain(image)
            const panneau = attributes.match(/panneau="([^"]+)"/)?.[1]
            if (panneau) expect(['primaire', 'secondaire', 'looks', 'defis']).toContain(panneau)
          }
          for (const [, kind, id] of body.matchAll(/::(mission|decor|widget)\{id="([^"]+)"\}/g)) {
            if (kind === 'mission') expect(MISSIONS.map((item) => item.id)).toContain(id)
            if (kind === 'decor') expect(SETS.map((item) => item.id)).toContain(id)
            if (kind === 'widget') expect(WIDGETS).toContain(id)
          }
          // Chaque photo citée existe dans public/ et porte une légende (crédit de l'auteur).
          for (const [, src, caption] of body.matchAll(/!\[[^\]]*\]\(([^ )]+)(?: "([^"]*)")?\)/g)) {
            expect(existsSync(join(__dirname, '../../public', src))).toBe(true)
            expect(caption ?? '').toMatch(/Photo : .+, Unsplash\./)
          }
          for (const [, nom] of body.matchAll(/^:::logiciel\{nom="([^"]+)"\}/gm)) expect(Object.keys(SOFTWARE)).toContain(nom)
          for (const [, attributes] of body.matchAll(/::oeuvre\{([^}]*)\}/g)) {
            expect(attributes).toMatch(/youtube="[\w-]{11}"/)
            expect(attributes).toMatch(/titre="[^"]+"/)
          }
          for (const [, attributes] of body.matchAll(/::media\{([^}]*)\}/g)) {
            const slot = attributes.match(/id="([a-z0-9-]{3,80})"/)?.[1]
            expect(slot, `emplacement média mal nommé dans ${course.id}/${lesson.id}`).toBeTruthy()
            // Un identifiant d'emplacement ne sert qu'une fois dans toute l'école.
            expect(mediaSlots.get(slot!) ?? `${course.id}/${lesson.id}`).toBe(`${course.id}/${lesson.id}`)
            mediaSlots.set(slot!, `${course.id}/${lesson.id}`)
          }
          // Chaque bloc ::: ouvert est refermé.
          const opens = (body.match(/^:::[a-z]/gm) ?? []).length
          const closes = (body.match(/^:::\s*$/gm) ?? []).length
          expect(closes).toBe(opens)
        }
      })

      if (!course.reference) it(`${course.id}/${module.id} : quiz bien formé`, () => {
        const quiz = QUIZZES[course.id]?.[module.id]
        expect(quiz?.length ?? 0).toBeGreaterThanOrEqual(4)
        for (const question of quiz ?? []) {
          expect(question.answer).toBeGreaterThanOrEqual(0)
          expect(question.answer).toBeLessThan(question.choices.length)
          expect(question.explanation.length).toBeGreaterThan(20)
        }
      })
    }
  }

  it('aucun fichier de leçon orphelin', () => {
    const declared = new Set(COURSES.flatMap((course) => course.modules.flatMap((module) => module.lessons.map((lesson) => `${course.id}/${lesson.id}.md`))))
    for (const course of COURSES) {
      let files: string[] = []
      try { files = readdirSync(join(__dirname, course.id)).filter((name) => name.endsWith('.md')) } catch { continue }
      for (const file of files) expect(declared).toContain(`${course.id}/${file}`)
    }
  })
})
