// Paiement unique via Paystack (compte « Starter », possible sans entreprise en Côte d'Ivoire).
// Pour changer de prestataire (CinetPay…), il suffit de réécrire ce fichier : le reste du serveur
// n'utilise que startPayment, verifyPayment et handleWebhook.
import { HttpError, now } from './http'
import { hmacSha512, randomHex, safeEqual } from './crypto'
import { secrets } from './secrets'

const API = 'https://api.paystack.co'

export interface Price { amount: number; currency: string }

export async function getPrice(env: Env): Promise<Price | null> {
  const rows = await env.DB.prepare("SELECT key, value FROM settings WHERE key IN ('price', 'currency')").all<{ key: string; value: string }>()
  const map = Object.fromEntries(rows.results.map((row) => [row.key, row.value]))
  const amount = Number(map.price)
  if (!Number.isInteger(amount) || amount <= 0) return null
  return { amount, currency: map.currency || 'XOF' }
}

export function paymentsReady(env: Env) {
  return Boolean(secrets(env).paystackKey)
}

// Paystack attend le montant en sous-unités. Pour le XOF, qui n'en a pas, sa documentation
// demande quand même de multiplier par 100 (10000 = 100 XOF). À contrôler au premier essai en mode test.
const toSubunits = (price: Price) => price.amount * 100

async function paystack<T>(env: Env, path: string, init: RequestInit = {}) {
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${secrets(env).paystackKey}`, 'content-type': 'application/json', ...init.headers },
  })
  const data = await response.json().catch(() => null) as { status?: boolean; message?: string; data?: T } | null
  if (!response.ok || !data?.status || !data.data) throw new HttpError(502, `Le service de paiement a répondu : ${data?.message ?? response.status}`)
  return data.data
}

export async function startPayment(env: Env, request: Request, user: { id: string; email: string }) {
  if (!paymentsReady(env)) throw new HttpError(503, 'Le paiement en ligne n’est pas encore ouvert. Contactez l’école.')
  const price = await getPrice(env)
  if (!price) throw new HttpError(503, 'Le prix n’est pas encore fixé. Contactez l’école.')
  const reference = `focus-${randomHex(10)}`
  await env.DB.prepare('INSERT INTO payments (reference, user_id, provider, amount, currency, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(reference, user.id, 'paystack', price.amount, price.currency, 'pending', now()).run()
  const callback = `${new URL(request.url).origin}/paiement/retour`
  const data = await paystack<{ authorization_url: string }>(env, '/transaction/initialize', {
    method: 'POST',
    body: JSON.stringify({ email: user.email, amount: String(toSubunits(price)), currency: price.currency, reference, callback_url: callback, metadata: { user_id: user.id } }),
  })
  return data.authorization_url
}

interface Verified { status: string; amount: number; currency: string; channel?: string; reference: string }

/** Vérifie auprès de Paystack (jamais sur la seule parole du navigateur) et ouvre l'accès si tout concorde. */
export async function verifyPayment(env: Env, reference: string) {
  const payment = await env.DB.prepare('SELECT * FROM payments WHERE reference = ?').bind(reference)
    .first<{ reference: string; user_id: string; amount: number; currency: string; status: string }>()
  if (!payment) throw new HttpError(404, 'Paiement inconnu.')
  if (payment.status === 'success') return { userId: payment.user_id, status: 'success' as const }
  const data = await paystack<Verified>(env, `/transaction/verify/${encodeURIComponent(reference)}`)
  const matches = data.status === 'success' && data.amount === payment.amount * 100 && data.currency === payment.currency
  if (!matches) {
    if (data.status === 'failed' || data.status === 'abandoned' || data.status === 'reversed') {
      await env.DB.prepare("UPDATE payments SET status = 'failed' WHERE reference = ? AND status = 'pending'").bind(reference).run()
      return { userId: payment.user_id, status: 'failed' as const }
    }
    return { userId: payment.user_id, status: 'pending' as const }
  }
  await env.DB.batch([
    env.DB.prepare("UPDATE payments SET status = 'success', paid_at = ?, channel = ? WHERE reference = ?").bind(now(), data.channel ?? null, reference),
    // Un accès déjà accordé (invitation, admin) n'est pas remplacé.
    env.DB.prepare("UPDATE users SET access = 'paid' WHERE id = ? AND access = 'none'").bind(payment.user_id),
  ])
  return { userId: payment.user_id, status: 'success' as const }
}

export async function handleWebhook(env: Env, request: Request) {
  if (!paymentsReady(env)) return new Response(null, { status: 503 })
  const raw = await request.text()
  const signature = request.headers.get('x-paystack-signature') ?? ''
  if (!safeEqual(await hmacSha512(secrets(env).paystackKey, raw), signature)) return new Response(null, { status: 401 })
  const event = JSON.parse(raw) as { event?: string; data?: { reference?: string } }
  if (event.event === 'charge.success' && event.data?.reference) {
    try { await verifyPayment(env, event.data.reference) } catch { /* référence inconnue : ignorée */ }
  }
  return new Response(null, { status: 200 })
}
