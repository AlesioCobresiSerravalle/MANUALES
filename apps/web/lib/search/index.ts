import { createSearchClient, searchContenidos, type ContenidoSearchResult } from '@selex/search-client'

// Server-only: MEILISEARCH_API_KEY nunca debe tener el prefijo NEXT_PUBLIC_
// ni llegar al navegador (Estructura_SELEX_v2.md sección 5 + pedido de
// Fase 3, punto 8). El SearchBar del cliente solo habla con
// /api/search (route handler), nunca con Meilisearch directamente.
const MEILISEARCH_HOST = process.env.MEILISEARCH_HOST ?? 'http://127.0.0.1:7700'
const MEILISEARCH_API_KEY = process.env.MEILISEARCH_API_KEY

const client = createSearchClient({
  host: MEILISEARCH_HOST,
  apiKey: MEILISEARCH_API_KEY,
})

export class SearchUnavailableError extends Error {
  constructor(cause?: unknown) {
    super('El buscador no está disponible en este momento.')
    this.name = 'SearchUnavailableError'
    this.cause = cause
  }
}

export async function search(query: string, limit?: number): Promise<ContenidoSearchResult> {
  try {
    return await searchContenidos(client, query, { limit })
  } catch (cause) {
    throw new SearchUnavailableError(cause)
  }
}
