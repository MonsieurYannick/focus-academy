export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

export function json(data: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers },
  })
}

export async function body<T = Record<string, unknown>>(request: Request): Promise<T> {
  try {
    const value = await request.json()
    if (!value || typeof value !== 'object') throw new Error()
    return value as T
  } catch {
    throw new HttpError(400, 'Requête illisible.')
  }
}

export function text(value: unknown, max = 200): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/** Refuse les requêtes d'écriture venues d'un autre site (protection CSRF, en plus du cookie SameSite=Lax). */
export function checkOrigin(request: Request) {
  if (request.method === 'GET' || request.method === 'HEAD') return
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) throw new HttpError(403, 'Origine refusée.')
  // Un formulaire d'un autre site ne peut pas envoyer de JSON sans autorisation CORS : exigé pour POST.
  if (request.method === 'POST' && !(request.headers.get('content-type') ?? '').includes('application/json')) throw new HttpError(415, 'JSON attendu.')
}

export const now = () => Date.now()
