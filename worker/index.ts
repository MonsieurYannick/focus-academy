import { body, checkOrigin, HttpError, json, now, text } from './http'
import { hashPassword, inviteCode, PBKDF2_ITERATIONS, randomHex, safeEqual, temporaryPassword } from './crypto'
import {
  clientIp, createSession, currentUser, destroySession, hasFullAccess, normalizeEmail, publicUser, rateLimit, recordAttempt,
  requireAdmin, requireFull, requireUser, validEmail, type UserRow,
} from './auth'
import { allMediaSlots, gradeQuiz, lessonContent, findModule, mediaSlotsIn, VALID_LESSON_KEYS } from './content'
import { secrets } from './secrets'
import { getPrice, handleWebhook, paymentsReady, startPayment, verifyPayment } from './payments'
import { declarePayment, getManualSettings, pendingDeclaration, reviewPayment, saveManualSettings } from './manual'
import { adminCertificates, decideCertificate, myCertificates, requestCertificate, verifyCertificate } from './certificates'

import { QUIZ_PASS } from '../src/courses/types'
const MAX_PROGRESS_ROWS = 2000

type Handler = (request: Request, env: Env, params: string[]) => Promise<Response>
const routes: [string, RegExp, Handler][] = []
const route = (method: string, pattern: string, handler: Handler) => routes.push([method, new RegExp(`^${pattern}$`), handler])

async function passwordFields(password: string) {
  const salt = randomHex(16)
  return { hash: await hashPassword(password, salt), salt, iterations: PBKDF2_ITERATIONS }
}

function checkPassword(password: string) {
  if (password.length < 8) throw new HttpError(400, 'Le mot de passe doit contenir au moins 8 caractères.')
  if (password.length > 200) throw new HttpError(400, 'Mot de passe trop long.')
}

// ---------- Compte ----------

route('GET', '/api/me', async (request, env) => {
  const user = await currentUser(env, request)
  const price = await getPrice(env)
  const manual = await getManualSettings(env)
  const pending = user && !hasFullAccess(user) ? await pendingDeclaration(env, user.id) : null
  return json({ user: user ? publicUser(user) : null, price, paymentsReady: paymentsReady(env), manual, pending })
})

route('POST', '/api/auth/signup', async (request, env) => {
  const input = await body(request)
  const email = normalizeEmail(text(input.email, 254))
  const name = text(input.name, 80)
  const password = typeof input.password === 'string' ? input.password : ''
  const code = text(input.code, 64).toUpperCase()
  if (!validEmail(email)) throw new HttpError(400, 'Adresse e-mail invalide.')
  if (name.length < 2) throw new HttpError(400, 'Indiquez votre nom.')
  checkPassword(password)
  await rateLimit(env, `signup:${clientIp(request)}`, 10, 3_600_000)
  await recordAttempt(env, `signup:${clientIp(request)}`)

  const exists = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first()
  if (exists) throw new HttpError(409, 'Un compte existe déjà avec cette adresse. Connectez-vous.')

  let role: 'student' | 'admin' = 'student'
  let invite: string | null = null
  if (code) {
    const adminCode = secrets(env).adminSetupCode
    if (adminCode && safeEqual(code, adminCode.toUpperCase())) {
      const admin = await env.DB.prepare("SELECT id FROM users WHERE role = 'admin'").first()
      if (admin) throw new HttpError(400, 'Code invalide ou déjà utilisé.')
      role = 'admin'
    } else {
      const row = await env.DB.prepare('SELECT code FROM invites WHERE code = ? AND used_by IS NULL').bind(code).first<{ code: string }>()
      if (!row) throw new HttpError(400, 'Code invalide ou déjà utilisé.')
      invite = row.code
    }
  }

  const id = crypto.randomUUID()
  const pw = await passwordFields(password)
  const statements = [
    env.DB.prepare('INSERT INTO users (id, email, name, password_hash, password_salt, password_iterations, role, access, created_at, last_seen_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, email, name, pw.hash, pw.salt, pw.iterations, role, invite ? 'invited' : 'none', now(), now()),
  ]
  if (invite) statements.push(env.DB.prepare('UPDATE invites SET used_by = ?, used_at = ? WHERE code = ? AND used_by IS NULL').bind(id, now(), invite))
  const results = await env.DB.batch(statements)
  // Deux inscriptions simultanées avec le même code : seule la première garde l'accès.
  if (invite && results[1].meta.changes === 0) await env.DB.prepare("UPDATE users SET access = 'none' WHERE id = ?").bind(id).run()

  const user = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first<UserRow>()
  return json({ user: publicUser(user!) }, 201, { 'set-cookie': await createSession(env, request, id) })
})

route('POST', '/api/auth/login', async (request, env) => {
  const input = await body(request)
  const email = normalizeEmail(text(input.email, 254))
  const password = typeof input.password === 'string' ? input.password.slice(0, 200) : ''
  await rateLimit(env, `login:${email}`, 8, 900_000)
  await rateLimit(env, `login-ip:${clientIp(request)}`, 40, 900_000)
  const user = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first<UserRow>()
  // Même coût de calcul que l'adresse existe ou non.
  const hash = await hashPassword(password, user?.password_salt ?? '00'.repeat(16), user?.password_iterations ?? PBKDF2_ITERATIONS)
  if (!user || !safeEqual(hash, user.password_hash)) {
    await recordAttempt(env, `login:${email}`)
    await recordAttempt(env, `login-ip:${clientIp(request)}`)
    throw new HttpError(401, 'Adresse ou mot de passe incorrect.')
  }
  return json({ user: publicUser(user) }, 200, { 'set-cookie': await createSession(env, request, user.id) })
})

route('POST', '/api/auth/logout', async (request, env) => {
  return json({ ok: true }, 200, { 'set-cookie': await destroySession(env, request) })
})

route('POST', '/api/auth/password', async (request, env) => {
  const user = await requireUser(env, request)
  const input = await body(request)
  const current = typeof input.current === 'string' ? input.current.slice(0, 200) : ''
  const next = typeof input.next === 'string' ? input.next : ''
  await rateLimit(env, `password:${user.id}`, 8, 900_000)
  if (!safeEqual(await hashPassword(current, user.password_salt, user.password_iterations), user.password_hash)) {
    await recordAttempt(env, `password:${user.id}`)
    throw new HttpError(400, 'Mot de passe actuel incorrect.')
  }
  checkPassword(next)
  const pw = await passwordFields(next)
  await env.DB.prepare('UPDATE users SET password_hash = ?, password_salt = ?, password_iterations = ?, must_change_password = 0 WHERE id = ?')
    .bind(pw.hash, pw.salt, pw.iterations, user.id).run()
  return json({ ok: true })
})

route('POST', '/api/access/redeem', async (request, env) => {
  const user = await requireUser(env, request)
  if (hasFullAccess(user)) return json({ user: publicUser(user) })
  const code = text((await body(request)).code, 64).toUpperCase()
  await rateLimit(env, `redeem:${user.id}`, 10, 3_600_000)
  await recordAttempt(env, `redeem:${user.id}`)
  const claimed = await env.DB.prepare('UPDATE invites SET used_by = ?, used_at = ? WHERE code = ? AND used_by IS NULL').bind(user.id, now(), code).run()
  if (!claimed.meta.changes) throw new HttpError(400, 'Code invalide ou déjà utilisé.')
  await env.DB.prepare("UPDATE users SET access = 'invited' WHERE id = ? AND access = 'none'").bind(user.id).run()
  return json({ user: publicUser({ ...user, access: 'invited' }) })
})

// ---------- Paiement ----------

route('POST', '/api/pay/start', async (request, env) => {
  const user = await requireUser(env, request)
  if (hasFullAccess(user)) throw new HttpError(400, 'Votre accès est déjà ouvert.')
  return json({ url: await startPayment(env, request, user) })
})

route('POST', '/api/pay/verify', async (request, env) => {
  const user = await requireUser(env, request)
  const reference = text((await body(request)).reference, 64)
  if (!/^focus-[0-9a-f]{20}$/.test(reference)) throw new HttpError(400, 'Référence invalide.')
  const result = await verifyPayment(env, reference)
  if (result.userId !== user.id) throw new HttpError(404, 'Paiement inconnu.')
  const fresh = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first<UserRow>()
  return json({ status: result.status, user: publicUser(fresh!) })
})

route('POST', '/api/pay/declare', async (request, env) => {
  const user = await requireUser(env, request)
  if (hasFullAccess(user)) throw new HttpError(400, 'Votre accès est déjà ouvert.')
  await rateLimit(env, `declare:${user.id}`, 5, 86_400_000)
  await recordAttempt(env, `declare:${user.id}`)
  await declarePayment(env, user, await body(request))
  return json({ pending: await pendingDeclaration(env, user.id) }, 201)
})

// ---------- Contenu et progression ----------

route('GET', '/api/lessons/([a-z0-9-]+)/([a-z0-9-]+)', async (request, env, [courseId, lessonId]) => {
  await requireFull(env, request)
  const content = lessonContent(courseId, lessonId)
  if (!content) throw new HttpError(404, 'Leçon introuvable.')
  // Liens collés par l'école pour les emplacements ::media de cette leçon (absents = rien à afficher).
  const slots = mediaSlotsIn(content.body).map((item) => item.slot)
  const media: Record<string, { url: string; credit: string }> = {}
  if (slots.length) {
    const rows = await env.DB.prepare(`SELECT slot, url, credit FROM media WHERE slot IN (${slots.map(() => '?').join(', ')})`).bind(...slots).all<{ slot: string; url: string; credit: string }>()
    for (const row of rows.results) media[row.slot] = { url: row.url, credit: row.credit }
  }
  return json({ ...content, media })
})

route('POST', '/api/quiz/([a-z0-9-]+)/([a-z0-9-]+)', async (request, env, [courseId, moduleId]) => {
  const user = await requireFull(env, request)
  if (!findModule(courseId, moduleId)) throw new HttpError(404, 'Quiz introuvable.')
  const graded = gradeQuiz(courseId, moduleId, (await body(request)).answers)
  if (!graded) throw new HttpError(400, 'Réponses incomplètes.')
  const key = `${courseId}/${moduleId}`
  const previous = await env.DB.prepare("SELECT value FROM progress WHERE user_id = ? AND kind = 'quiz' AND key = ?").bind(user.id, key).first<{ value: string }>()
  const best = previous ? JSON.parse(previous.value) as { score: number; total: number } : null
  if (!best || graded.score / graded.total > best.score / best.total) {
    await env.DB.prepare("INSERT INTO progress (user_id, kind, key, value, updated_at) VALUES (?, 'quiz', ?, ?, ?) ON CONFLICT (user_id, kind, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
      .bind(user.id, key, JSON.stringify({ score: graded.score, total: graded.total, at: now() }), now()).run()
  }
  return json(graded)
})

interface ProgressData {
  lessons: Record<string, number>
  quizzes: Record<string, { score: number; total: number; at: number }>
  checks: Record<string, boolean>
  missions: Record<string, number>
  last: { course: string; lesson: string } | null
}

async function readProgress(env: Env, userId: string): Promise<ProgressData> {
  const rows = await env.DB.prepare('SELECT kind, key, value FROM progress WHERE user_id = ?').bind(userId).all<{ kind: string; key: string; value: string }>()
  const data: ProgressData = { lessons: {}, quizzes: {}, checks: {}, missions: {}, last: null }
  for (const row of rows.results) {
    if (row.kind === 'lesson') data.lessons[row.key] = Number(row.value)
    else if (row.kind === 'mission') data.missions[row.key] = Number(row.value)
    else if (row.kind === 'check') data.checks[row.key] = true
    else if (row.kind === 'quiz') data.quizzes[row.key] = JSON.parse(row.value)
    else if (row.kind === 'last') data.last = JSON.parse(row.value)
  }
  return data
}

function validProgress(kind: string, key: string, value: unknown) {
  if (kind === 'lesson') return VALID_LESSON_KEYS.has(key)
  if (kind === 'check') return VALID_LESSON_KEYS.has(key.split('#')[0]) && /#\d{1,3}$/.test(key)
  if (kind === 'mission') return /^[a-z0-9-]{1,40}$/.test(key)
  if (kind === 'last') {
    const last = value as { course?: unknown; lesson?: unknown } | null
    return key === 'last' && !!last && VALID_LESSON_KEYS.has(`${last.course}/${last.lesson}`)
  }
  return false
}

route('GET', '/api/progress', async (request, env) => {
  const user = await requireUser(env, request)
  return json(await readProgress(env, user.id))
})

/** Une seule écriture : { kind, key, value } ; value null efface (leçon décochée…). */
route('POST', '/api/progress', async (request, env) => {
  const user = await requireUser(env, request)
  const input = await body(request)
  const kind = text(input.kind, 10)
  const key = text(input.key, 120)
  // Les élèves sans accès peuvent quand même garder leurs missions gratuites du studio.
  if (kind !== 'mission' && !hasFullAccess(user)) throw new HttpError(402, 'Réservé aux élèves inscrits.')
  if (!validProgress(kind, key, input.value)) throw new HttpError(400, 'Progression invalide.')
  if (input.value === null || input.value === false) {
    await env.DB.prepare('DELETE FROM progress WHERE user_id = ? AND kind = ? AND key = ?').bind(user.id, kind, key).run()
    return json({ ok: true })
  }
  const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM progress WHERE user_id = ?').bind(user.id).first<{ n: number }>()
  if ((count?.n ?? 0) >= MAX_PROGRESS_ROWS) throw new HttpError(400, 'Trop de données de progression.')
  const value = kind === 'last' ? JSON.stringify({ course: (input.value as ProgressData['last'])!.course, lesson: (input.value as ProgressData['last'])!.lesson }) : kind === 'check' ? '1' : String(now())
  await env.DB.prepare('INSERT INTO progress (user_id, kind, key, value, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (user_id, kind, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at')
    .bind(user.id, kind, key, value, now()).run()
  return json({ ok: true })
})

/** Reprise de la progression enregistrée dans le navigateur avant les comptes (leçons, cases, missions ; pas les quiz, invérifiables). */
route('POST', '/api/progress/import', async (request, env) => {
  const user = await requireUser(env, request)
  const input = await body<{ lessons?: Record<string, unknown>; checks?: Record<string, unknown>; missions?: unknown }>(request)
  const existing = await env.DB.prepare('SELECT COUNT(*) AS n FROM progress WHERE user_id = ?').bind(user.id).first<{ n: number }>()
  if ((existing?.n ?? 0) > 0) return json({ imported: 0 })
  const statements: D1PreparedStatement[] = []
  const insert = (kind: string, key: string, value: string) => statements.push(env.DB.prepare('INSERT OR IGNORE INTO progress (user_id, kind, key, value, updated_at) VALUES (?, ?, ?, ?, ?)').bind(user.id, kind, key, value, now()))
  if (hasFullAccess(user)) {
    for (const [key, at] of Object.entries(input.lessons ?? {})) if (validProgress('lesson', key, null)) insert('lesson', key, String(Number(at) || now()))
    for (const [key, on] of Object.entries(input.checks ?? {})) if (on === true && validProgress('check', key, null)) insert('check', key, '1')
  }
  for (const id of Array.isArray(input.missions) ? input.missions : []) if (typeof id === 'string' && validProgress('mission', id, null)) insert('mission', id, String(now()))
  if (statements.length) await env.DB.batch(statements.slice(0, 500))
  return json({ imported: Math.min(statements.length, 500) })
})

// ---------- Administration (invisible : 404 pour tout autre compte) ----------

function summarize(rows: { kind: string; value: string }[]) {
  let lessons = 0, missions = 0, quizzesPassed = 0, quizzes = 0
  for (const row of rows) {
    if (row.kind === 'lesson') lessons++
    else if (row.kind === 'mission') missions++
    else if (row.kind === 'quiz') { quizzes++; const q = JSON.parse(row.value); if (q.score / q.total >= QUIZ_PASS) quizzesPassed++ }
  }
  return { lessons, missions, quizzes, quizzesPassed }
}

route('GET', '/api/admin/students', async (request, env) => {
  await requireAdmin(env, request)
  const users = await env.DB.prepare('SELECT id, email, name, role, access, created_at, last_seen_at FROM users ORDER BY created_at DESC').all()
  const progress = await env.DB.prepare("SELECT user_id, kind, value FROM progress WHERE kind IN ('lesson', 'mission', 'quiz')").all<{ user_id: string; kind: string; value: string }>()
  const byUser = new Map<string, { kind: string; value: string }[]>()
  for (const row of progress.results) byUser.set(row.user_id, [...(byUser.get(row.user_id) ?? []), row])
  return json({ students: users.results.map((user) => ({ ...user, ...summarize(byUser.get(user.id as string) ?? []) })) })
})

route('GET', '/api/admin/students/([0-9a-f-]{36})', async (request, env, [id]) => {
  await requireAdmin(env, request)
  const student = await env.DB.prepare('SELECT id, email, name, role, access, created_at, last_seen_at FROM users WHERE id = ?').bind(id).first()
  if (!student) throw new HttpError(404, 'Élève introuvable.')
  const payments = await env.DB.prepare('SELECT reference, amount, currency, status, created_at, paid_at, channel FROM payments WHERE user_id = ? ORDER BY created_at DESC').bind(id).all()
  const invite = await env.DB.prepare('SELECT code, note, used_at FROM invites WHERE used_by = ?').bind(id).first()
  return json({ student, progress: await readProgress(env, id), payments: payments.results, invite })
})

route('POST', '/api/admin/students/([0-9a-f-]{36})', async (request, env, [id]) => {
  const admin = await requireAdmin(env, request)
  const access = text((await body(request)).access, 10)
  if (!['none', 'manual'].includes(access)) throw new HttpError(400, 'Accès invalide.')
  if (id === admin.id) throw new HttpError(400, 'Impossible de modifier ton propre compte.')
  await env.DB.prepare("UPDATE users SET access = ? WHERE id = ? AND role = 'student'").bind(access, id).run()
  return json({ ok: true })
})

route('POST', '/api/admin/students/([0-9a-f-]{36})/password', async (request, env, [id]) => {
  const admin = await requireAdmin(env, request)
  if (id === admin.id) throw new HttpError(400, 'Changez votre propre mot de passe depuis « Mon compte ».')
  const temporary = temporaryPassword()
  const pw = await passwordFields(temporary)
  const result = await env.DB.prepare('UPDATE users SET password_hash = ?, password_salt = ?, password_iterations = ?, must_change_password = 1 WHERE id = ?')
    .bind(pw.hash, pw.salt, pw.iterations, id).run()
  if (!result.meta.changes) throw new HttpError(404, 'Élève introuvable.')
  const student = await env.DB.prepare('SELECT email FROM users WHERE id = ?').bind(id).first<{ email: string }>()
  // Déconnecte l'élève partout et lève un éventuel blocage dû à de mauvais essais.
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id),
    env.DB.prepare('DELETE FROM attempts WHERE key = ?').bind(`login:${student!.email}`),
  ])
  return json({ temporary })
})

route('GET', '/api/admin/invites', async (request, env) => {
  await requireAdmin(env, request)
  const rows = await env.DB.prepare('SELECT invites.code, invites.note, invites.created_at, invites.used_at, users.email AS used_by_email, users.name AS used_by_name FROM invites LEFT JOIN users ON users.id = invites.used_by ORDER BY invites.created_at DESC').all()
  return json({ invites: rows.results })
})

route('POST', '/api/admin/invites', async (request, env) => {
  await requireAdmin(env, request)
  const input = await body(request)
  const count = Math.max(1, Math.min(50, Math.floor(Number(input.count) || 1)))
  const note = text(input.note, 120)
  const codes = Array.from({ length: count }, inviteCode)
  await env.DB.batch(codes.map((code) => env.DB.prepare('INSERT INTO invites (code, note, created_at) VALUES (?, ?, ?)').bind(code, note, now())))
  return json({ codes }, 201)
})

route('DELETE', '/api/admin/invites/([A-Z0-9-]{9})', async (request, env, [code]) => {
  await requireAdmin(env, request)
  const result = await env.DB.prepare('DELETE FROM invites WHERE code = ? AND used_by IS NULL').bind(code).run()
  if (!result.meta.changes) throw new HttpError(400, 'Code introuvable ou déjà utilisé.')
  return json({ ok: true })
})

route('GET', '/api/admin/payments', async (request, env) => {
  await requireAdmin(env, request)
  const rows = await env.DB.prepare('SELECT payments.*, users.email, users.name FROM payments JOIN users ON users.id = payments.user_id ORDER BY payments.created_at DESC LIMIT 500').all()
  return json({ payments: rows.results })
})

route('POST', '/api/admin/payments/([a-z0-9-]{10,40})', async (request, env, [reference]) => {
  await requireAdmin(env, request)
  const decision = text((await body(request)).decision, 10)
  if (decision !== 'accept' && decision !== 'reject') throw new HttpError(400, 'Décision invalide.')
  await reviewPayment(env, reference, decision === 'accept')
  return json({ ok: true })
})

route('GET', '/api/admin/media', async (request, env) => {
  await requireAdmin(env, request)
  const rows = await env.DB.prepare('SELECT slot, url, credit, updated_at FROM media').all<{ slot: string; url: string; credit: string; updated_at: number }>()
  const urls = new Map(rows.results.map((row) => [row.slot, row]))
  return json({ slots: allMediaSlots().map((item) => ({ ...item, url: urls.get(item.slot)?.url ?? '', credit: urls.get(item.slot)?.credit ?? '', updatedAt: urls.get(item.slot)?.updated_at ?? null })) })
})

/** { slot, url, credit } : url vide = retirer le lien (l'emplacement n'affiche plus rien) ; credit = créateur de la vidéo. */
route('POST', '/api/admin/media', async (request, env) => {
  await requireAdmin(env, request)
  const input = await body(request)
  const slot = text(input.slot, 80)
  if (!allMediaSlots().some((item) => item.slot === slot)) throw new HttpError(404, 'Emplacement inconnu.')
  const url = text(input.url, 500)
  if (!url) {
    await env.DB.prepare('DELETE FROM media WHERE slot = ?').bind(slot).run()
    return json({ ok: true })
  }
  let parsed: URL
  try { parsed = new URL(url) } catch { throw new HttpError(400, 'Collez une adresse complète (https://…).') }
  if (parsed.protocol !== 'https:') throw new HttpError(400, 'Le lien doit commencer par https://')
  const credit = text(input.credit, 120)
  await env.DB.prepare('INSERT INTO media (slot, url, credit, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT (slot) DO UPDATE SET url = excluded.url, credit = excluded.credit, updated_at = excluded.updated_at').bind(slot, url, credit, now()).run()
  return json({ ok: true })
})

route('GET', '/api/admin/settings', async (request, env) => {
  await requireAdmin(env, request)
  return json({ price: await getPrice(env), paymentsReady: paymentsReady(env), manual: await getManualSettings(env) })
})

route('POST', '/api/admin/settings', async (request, env) => {
  await requireAdmin(env, request)
  const input = await body(request)
  if ('price' in input) {
    const price = Math.floor(Number(input.price))
    if (!Number.isFinite(price) || price < 100 || price > 10_000_000) throw new HttpError(400, 'Prix invalide (entre 100 et 10 000 000 FCFA).')
    await env.DB.prepare("INSERT INTO settings (key, value) VALUES ('price', ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value").bind(String(price)).run()
  }
  await saveManualSettings(env, input)
  return json({ price: await getPrice(env), paymentsReady: paymentsReady(env), manual: await getManualSettings(env) })
})

// ---------- Certificats ----------

route('GET', '/api/certificates', async (request, env) => {
  const user = await requireFull(env, request)
  return json({ courses: await myCertificates(env, user) })
})

route('POST', '/api/certificates/([a-z0-9-]+)', async (request, env, [courseId]) => {
  const user = await requireFull(env, request)
  await rateLimit(env, `certificate:${user.id}`, 10, 86_400_000)
  await recordAttempt(env, `certificate:${user.id}`)
  const code = await requestCertificate(env, user, courseId, await body(request))
  return json({ code }, 201)
})

/** Vérification publique d'un certificat, sans compte. */
route('GET', '/api/certificates/verify/(FA-[0-9A-F]{6}-[0-9A-F]{6})', async (request, env, [code]) => {
  // Code de 48 bits aléatoires ; seuls les échecs comptent, pour freiner les essais au hasard.
  const key = `verify:${clientIp(request)}`
  await rateLimit(env, key, 30, 3_600_000)
  const certificate = await verifyCertificate(env, code)
  if (!certificate) {
    await recordAttempt(env, key)
    throw new HttpError(404, 'Aucun certificat ne correspond à ce code.')
  }
  return json({ certificate })
})

route('GET', '/api/admin/certificates', async (request, env) => {
  await requireAdmin(env, request)
  return json({ certificates: await adminCertificates(env) })
})

route('POST', '/api/admin/certificates/(FA-[0-9A-F]{6}-[0-9A-F]{6})', async (request, env, [code]) => {
  await requireAdmin(env, request)
  await decideCertificate(env, code, await body(request))
  return json({ ok: true })
})

// ---------- Aiguillage ----------

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/pay/webhook' && request.method === 'POST') return handleWebhook(env, request)
    try {
      checkOrigin(request)
      for (const [method, pattern, handler] of routes) {
        if (method !== request.method) continue
        const match = url.pathname.match(pattern)
        if (match) return await handler(request, env, match.slice(1))
      }
      return json({ error: 'Introuvable.' }, 404)
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message }, error.status)
      console.error(error)
      return json({ error: 'Erreur du serveur. Réessaie dans un instant.' }, 500)
    }
  },
} satisfies ExportedHandler<Env>
