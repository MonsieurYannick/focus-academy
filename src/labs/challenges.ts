import { balanceDistance, lumaStats, neutralGrade, vectorAngle, type Grade, type Pixels, type Wheel } from './color'

const num = (value: number, digits = 1) => value.toFixed(digits).replace('.', ',')

export type SourceMode = 'normal' | 'log' | 'dominante'

const wheel = (hue = 0, amount = 0, luma = 0): Wheel => ({ hue, amount, luma })

/** Looks de départ : recettes adaptées des préréglages de la formation, à décliner ensuite. */
export const LOOKS: { name: string; usage: string; grade: () => Grade }[] = [
  { name: 'Clean luxe', usage: 'Mariage, portrait élégant : propre, peaux naturelles, blancs crème.', grade: () => ({ ...neutralGrade(), temperature: 6, tint: 3, contrast: 0.96, saturation: 0.97, gain: wheel(40, 0.05, 0.02), lift: wheel(200, 0.03, 0.01), hsl: { ...neutralGrade().hsl, jaune: { hue: -6, sat: 0.82, lum: 0.15 }, vert: { hue: -6, sat: 0.6, lum: 0.1 } } }) },
  { name: 'Golden luxe', usage: 'Heure dorée, anniversaire : chaud, doré, profond.', grade: () => ({ ...neutralGrade(), temperature: 22, tint: 4, contrast: 1.1, saturation: 1.03, gain: wheel(42, 0.1, 0.02), gamma: wheel(35, 0.04, 0), lift: wheel(0, 0, -0.04), hsl: { ...neutralGrade().hsl, orange: { hue: -4, sat: 1.06, lum: 0.08 }, jaune: { hue: -14, sat: 1.05, lum: 0.05 } } }) },
  { name: 'Teal & orange', usage: 'Cinéma, clip : ombres bleu-vert, peaux chaudes.', grade: () => ({ ...neutralGrade(), contrast: 1.12, saturation: 1.05, lift: wheel(195, 0.12, -0.02), gain: wheel(32, 0.08, 0.01), hsl: { ...neutralGrade().hsl, orange: { hue: 2, sat: 1.1, lum: 0.05 }, vert: { hue: 25, sat: 0.6, lum: -0.1 }, bleu: { hue: -12, sat: 0.9, lum: 0 } } }) },
  { name: 'Pastel doux', usage: 'Beauté, lifestyle : noirs relevés, couleurs tendres.', grade: () => ({ ...neutralGrade(), contrast: 0.86, saturation: 0.82, lift: wheel(0, 0, 0.18), gamma: wheel(20, 0.02, 0.08) }) },
  { name: 'Froid éditorial', usage: 'Mode, architecture : bleu retenu, contraste net.', grade: () => ({ ...neutralGrade(), temperature: -18, tint: 2, contrast: 1.15, saturation: 0.85, gamma: wheel(215, 0.05, 0) }) },
  { name: 'Noir & blanc', usage: 'Portrait, reportage : contraste et matière.', grade: () => ({ ...neutralGrade(), saturation: 0, contrast: 1.25, lift: wheel(0, 0, -0.06), gain: wheel(0, 0, 0.05) }) },
]

/* ------------------------------------------------------------------ Défis notés */

export interface Challenge { id: string; title: string; mode: SourceMode; image: string; brief: string; target: string; measure: (graded: Pixels, original: Pixels, grade: Grade) => { ok: boolean; detail: string } }

export const CHALLENGES: Challenge[] = [
  {
    id: 'dominante', title: 'Neutraliser une dominante', mode: 'dominante', image: 'lifestyle',
    brief: 'L’image a été tournée avec une mauvaise balance des blancs (dominante froide). Retrouvez un rendu neutre avec Température et Teinte : sur la parade RVB, les trois colonnes doivent s’aligner sur les zones neutres.',
    target: 'Équilibre des couleurs à ± 0,12 IL',
    measure: (graded, original) => { const d = balanceDistance(graded, original); return { ok: d <= 0.12, detail: `écart ${num(d, 2)} IL` } },
  },
  {
    id: 'log-noirs-blancs', title: 'Poser les noirs et les blancs', mode: 'log', image: 'lifestyle',
    brief: 'Image « tournée en Log », sans LUT. Avec Exposition, Contraste et les roues Lift/Gain, étendez la forme d’onde : noirs entre 2 et 8 %, blancs entre 90 et 98 %.',
    target: 'Noirs 2–8 % · blancs 90–98 %',
    measure: (graded, _original, grade) => { const s = lumaStats(graded); const ok = !grade.lut && s.low >= 0.015 && s.low <= 0.085 && s.high >= 0.89 && s.high <= 0.985; return { ok, detail: `${grade.lut ? 'désactivez la LUT · ' : ''}noirs ${num(s.low * 100)} % · blancs ${num(s.high * 100)} %` } },
  },
  {
    id: 'peau', title: 'Ramener la peau à sa place', mode: 'dominante', image: 'peau-foncee-lumiere-chaude',
    brief: 'La dominante a décalé les tons chair. Sur le vectorscope, ramenez l’amas de la peau dans la zone dorée, à sa place d’origine, sans changer la carnation.',
    target: 'Peau dans la zone, à ± 4° et ± 0,1 IL de l’original',
    measure: (graded, original) => {
      // Zone centrale (visage et épaules) : pixels d'allure peau (plus de rouge que de bleu).
      const skin = (pixels: Pixels): [number, number, number, number] => {
        let r = 0; let g = 0; let b = 0; let n = 0
        for (let y = Math.floor(pixels.height * 0.25); y < pixels.height * 0.6; y++) for (let x = Math.floor(pixels.width * 0.25); x < pixels.width * 0.75; x++) {
          const i = (y * pixels.width + x) * 3
          r += pixels.data[i]; g += pixels.data[i + 1]; b += pixels.data[i + 2]; n++
        }
        return [r / n, g / n, b / n, n]
      }
      const [r, g, b] = skin(graded)
      const [r0, g0, b0] = skin(original)
      const delta = Math.abs(vectorAngle(r, g, b) - vectorAngle(r0, g0, b0))
      const angle = Math.min(delta, 360 - delta)
      const skinAngle = vectorAngle(r, g, b)
      const drift = Math.hypot(Math.log2((r / g) / (r0 / g0)), Math.log2((b / g) / (b0 / g0)))
      return { ok: angle <= 4 && drift <= 0.1, detail: `peau à ${num(skinAngle)}° · écart ${num(angle)}° · ${num(drift, 2)} IL` }
    },
  },
  {
    id: 'lut', title: 'Du Log au Rec.709', mode: 'log', image: 'food',
    brief: 'Activez la LUT Rec.709, puis ajustez l’exposition pour que l’image soit lisible sans écrêter : blancs sous 98 %, noirs non bouchés.',
    target: 'LUT activée · blancs ≤ 98 % · noirs non bouchés',
    measure: (graded, _original, grade) => {
      const s = lumaStats(graded)
      const ok = grade.lut && s.high <= 0.985 && s.clippedLow < 0.02 && s.high > 0.75
      return { ok, detail: `LUT ${grade.lut ? 'activée' : 'désactivée'} · blancs ${num(s.high * 100)} % · noirs bouchés ${num(s.clippedLow * 100, 1)} %` }
    },
  },
]

