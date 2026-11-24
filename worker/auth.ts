import { HttpError, now } from './http'
import { randomHex, sha256 } from './crypto'

export type Access = 'none' | 'invited' | 'paid' | 'manual'

export interface UserRow {
  id: string
  email: string
  name: string
  password_hash: string
  password_salt: string
  password_iterations: number
  role: 'student' | 'admin'
  access: Access
  must_change_password: number
  created_at: number
  last_seen_at: number | null
}

export interface PublicUser {
  id: string
  email: string
  name: string
  role: 'student' | 'admin'
  access: Access
  /** Accès complet aux cours, labos et au studio entier. */
  full: boolean
  mustChangePassword: boolean
}

export const SESSION_DAYS = 30
const COOKIE = 'focus_session'

export function hasFullAccess(user: Pick<UserRow, 'role' | 'access'>) {
  return user.role === 'admin' || user.access !== 'none'
}

export function publicUser(user: UserRow): PublicUser {
  return { id: user.id, email: user.email, name: user.name, role: user.role, access: user.access, full: hasFullAccess(user), mustChangePassword: Boolean(user.must_change_password) }
}

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase()
}

export function validEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
}

function readCookie(request: Request) {
  const header = request.headers.get('cookie') ?? ''
  for (const part of header.split(';')) {
    const [name, ...rest] = part.trim().split('=')
    if (name === COOKIE) return rest.join('=')
  }
  return null
}

function cookie(request: Request, value: string, maxAge: number) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`
}

export async function createSession(env: Env, request: Request, userId: string) {
  const token = randomHex(32)
  const created = now()
  await env.DB.prepare('INSERT INTO sessions (id, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(await sha256(token), userId, created, created + SESSION_DAYS * 86_400_000).run()
  return cookie(request, token, SESSION_DAYS * 86_400)
}

export async function destroySession(env: Env, request: Request) {
  const token = readCookie(request)
  if (token) await env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(await sha256(token)).run()
  return cookie(request, '', 0)
}

export async function currentUser(env: Env, request: Request): Promise<UserRow | null> {
  const token = readCookie(request)
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null
  const user = await env.DB.prepare('SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.id = ? AND sessions.expires_at > ?')
    .bind(await sha256(token), now()).first<UserRow>()
  if (!user) return null
  // « Vu pour la dernière fois » : au plus une écriture toutes les 5 minutes.
  if (!user.last_seen_at || now() - user.last_seen_at > 300_000) {
    await env.DB.prepare('UPDATE users SET last_seen_at = ? WHERE id = ?').bind(now(), user.id).run()
  }
  return user
}

export async function requireUser(env: Env, request: Request) {
  const user = await currentUser(env, request)
  if (!user) throw new HttpError(401, 'Connectez-vous pour continuer.')
  return user
}

export async function requireFull(env: Env, request: Request) {
  const user = await requireUser(env, request)
  if (!hasFullAccess(user)) throw new HttpError(402, 'Cette partie est réservée aux élèves inscrits.')
  return user
}

export async function requireAdmin(env: Env, request: Request) {
  const user = await currentUser(env, request)
  // 404 plutôt que 403 : l'espace d'administration ne doit pas révéler son existence.
  if (!user || user.role !== 'admin') throw new HttpError(404, 'Introuvable.')
  return user
}

/** Limite simple : au plus `max` événements par clé sur la fenêtre donnée. */
export async function rateLimit(env: Env, key: string, max: number, windowMs: number) {
  const since = now() - windowMs
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?').bind(key, since).first<{ n: number }>()
  if ((row?.n ?? 0) >= max) throw new HttpError(429, 'Trop d’essais. Réessayez dans quelques minutes.')
}

export async function recordAttempt(env: Env, key: string) {
  await env.DB.batch([
    env.DB.prepare('INSERT INTO attempts (key, at) VALUES (?, ?)').bind(key, now()),
    env.DB.prepare('DELETE FROM attempts WHERE at < ?').bind(now() - 86_400_000),
  ])
}

export function clientIp(request: Request) {
  return request.headers.get('cf-connecting-ip') ?? 'local'
}
