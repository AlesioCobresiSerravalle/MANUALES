import type { PayloadListResponse } from './types'

const CMS_URL = process.env.CMS_URL ?? 'http://localhost:3001'

// Distingue "no encontrado" (404 legítimo) de "el CMS no respondió"
// (para poder mostrar un mensaje de servicio no disponible en vez de un
// stack trace — punto 14 del pedido de Fase 3).
export class PayloadFetchError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message)
    this.name = 'PayloadFetchError'
  }
}

interface FetchOptions {
  revalidate?: number | false
}

async function payloadFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${CMS_URL}${path}`, {
      next: { revalidate: options.revalidate ?? 30 },
    })
  } catch (cause) {
    throw new PayloadFetchError('No se pudo conectar con el CMS.', cause)
  }

  if (!res.ok) {
    throw new PayloadFetchError(`El CMS respondió con estado ${res.status}.`)
  }

  return (await res.json()) as T
}

function toQueryString(params: Record<string, string | number | string[] | undefined>): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue
    if (Array.isArray(value)) {
      value.forEach((v) => search.append(key, v))
    } else {
      search.set(key, String(value))
    }
  }
  return search.toString()
}

export async function payloadFind<T>(
  collection: string,
  query: Record<string, string | number | string[] | undefined>,
  options?: FetchOptions,
): Promise<PayloadListResponse<T>> {
  const qs = toQueryString(query)
  return payloadFetch<PayloadListResponse<T>>(`/api/${collection}${qs ? `?${qs}` : ''}`, options)
}
