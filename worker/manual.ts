// Paiement manuel : l'élève paie par le lien Wave ou par virement sur le RIB, puis déclare son paiement.
// L'administration vérifie la réception sur son téléphone ou son compte, et valide (accès ouvert) ou refuse.
import { HttpError, now, text } from './http'
import { randomHex } from './crypto'
import { getPrice } from './payments'

export interface ManualSettings {
  /** Lien de paiement Wave (https). */
  wave: string | null
  /** Coordonnées bancaires affichées aux élèves (RIB). */
  bank: string | null
  /** Contact pour les questions de paiement (WhatsApp, téléphone, e-mail). */
  contact: string | null
}

const KEYS = { wave: 'manual_wave', bank: 'manual_bank', contact: 'manual_contact' } as const

export async function getManualSettings(env: Env): Promise<ManualSettings> {
  const rows = await env.DB.prepare("SELECT key, value FROM settings WHERE key IN ('manual_wave', 'manual_bank', 'manual_contact')").all<{ key: string; value: string }>()
  const map = Object.fromEntries(rows.results.map((row) => [row.key, row.value]))
  return { wave: map[KEYS.wave] || null, bank: map[KEYS.bank] || null, contact: map[KEYS.contact] || null }
}

/** Enregistre les champs présents dans `input` (chaîne vide = effacer). */
export async function saveManualSettings(env: Env, input: Record<string, unknown>) {
  const statements: D1PreparedStatement[] = []
  const save = (key: string, value: string) => statements.push(
    value
      ? env.DB.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value').bind(key, value)
      : env.DB.prepare('DELETE FROM settings WHERE key = ?').bind(key),
  )
  if ('wave' in input) {
    const wave = text(input.wave, 300)
    if (wave) {
      let url: URL
      try { url = new URL(wave) } catch { throw new HttpError(400, 'Le lien Wave doit être une adresse complète (https://…).') }
      if (url.protocol !== 'https:') throw new HttpError(400, 'Le lien Wave doit commencer par https://')
    }
    save(KEYS.wave, wave)
  }
  if ('bank' in input) save(KEYS.bank, typeof input.bank === 'string' ? input.bank.trim().slice(0, 600) : '')
  if ('contact' in input) save(KEYS.contact, text(input.contact, 160))
  if (statements.length) await env.DB.batch(statements)
}

export async function declarePayment(env: Env, user: { id: string }, input: Record<string, unknown>) {
  const method = text(input.method, 10)
  if (method !== 'wave' && method !== 'virement') throw new HttpError(400, 'Moyen de paiement invalide.')
  const proof = text(input.proof, 200)
  if (proof.length < 3) throw new HttpError(400, 'Indiquez le numéro utilisé ou la référence de la transaction.')
  const price = await getPrice(env)
  if (!price) throw new HttpError(503, 'Le prix n’est pas encore fixé. Contactez l’école.')
  const pending = await env.DB.prepare("SELECT reference FROM payments WHERE user_id = ? AND status = 'pending' AND provider IN ('wave', 'virement')").bind(user.id).first()
  if (pending) throw new HttpError(409, 'Une déclaration est déjà en attente de vérification.')
  const reference = `manuel-${randomHex(8)}`
  await env.DB.prepare("INSERT INTO payments (reference, user_id, provider, amount, currency, status, created_at, note) VALUES (?, ?, ?, ?, ?, 'pending', ?, ?)")
    .bind(reference, user.id, method, price.amount, price.currency, now(), proof).run()
  return reference
}

export async function pendingDeclaration(env: Env, userId: string) {
  return env.DB.prepare("SELECT reference, provider, amount, currency, created_at, note FROM payments WHERE user_id = ? AND status = 'pending' AND provider IN ('wave', 'virement') ORDER BY created_at DESC").bind(userId).first()
}

export async function reviewPayment(env: Env, reference: string, accept: boolean) {
  const payment = await env.DB.prepare("SELECT user_id FROM payments WHERE reference = ? AND status = 'pending' AND provider IN ('wave', 'virement')").bind(reference).first<{ user_id: string }>()
  if (!payment) throw new HttpError(404, 'Déclaration introuvable ou déjà traitée.')
  if (!accept) {
    await env.DB.prepare("UPDATE payments SET status = 'failed' WHERE reference = ?").bind(reference).run()
    return
  }
  await env.DB.batch([
    env.DB.prepare("UPDATE payments SET status = 'success', paid_at = ?, channel = provider WHERE reference = ?").bind(now(), reference),
    env.DB.prepare("UPDATE users SET access = 'paid' WHERE id = ? AND access = 'none'").bind(payment.user_id),
  ])
}
