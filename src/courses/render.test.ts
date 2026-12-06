// Rend chaque leçon comme dans le site : une directive mal écrite ou un plantage du rendu fait échouer le test.
import { describe, it, expect } from 'vitest'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { LessonBody } from './LessonBody'
const files = import.meta.glob('./*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
describe('rendu de toutes les leçons (aucune directive brute, onglets formés)', () => {
  for (const [f, markdown] of Object.entries(files)) it(f, () => {
    const html = renderToStaticMarkup(h(MemoryRouter, null, h(LessonBody, { markdown, checkPrefix: 't' })))
    expect(html.replace(/<[^>]+>/g, ' ')).not.toMatch(/:::|::\w/)
    if (/:::logiciel/.test(markdown)) expect(html).toContain('role="tablist"')
  })
})
