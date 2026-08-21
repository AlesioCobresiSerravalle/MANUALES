import type { Meilisearch } from 'meilisearch'

export const CONTENIDO_INDEX = 'contenido'

// Espejo del documento que `apps/cms/src/search/syncContenido.ts` indexa
// para cada `Contenido` publicado. Mantener sincronizado con ese hook.
export interface ContenidoSearchHit {
  id: number
  titulo: string
  slug: string
  descripcion: string
  palabrasClave: string[]
  sinonimos: string[]
  expresionesNaturales: string[]
  preguntasFrecuentes: string[]
  tipoContenido: string
  seccion: string
}

export interface ContenidoSearchResult {
  query: string
  hits: ContenidoSearchHit[]
  estimatedTotalHits: number
  processingTimeMs: number
}

/**
 * Búsqueda MVP sobre el índice `contenido` (Estructura_SELEX_v2.md sección
 * 9): título, resumen, palabras clave, sinónimos, expresiones naturales y
 * preguntas frecuentes ya están marcados como campos buscables en la
 * configuración del índice. Sin ranking editorial ni detección de
 * intención todavía — eso es una fase posterior.
 */
export async function searchContenidos(
  client: Meilisearch,
  query: string,
  options: { limit?: number } = {},
): Promise<ContenidoSearchResult> {
  const trimmed = query.trim()
  if (!trimmed) {
    return { query: trimmed, hits: [], estimatedTotalHits: 0, processingTimeMs: 0 }
  }

  const result = await client.index<ContenidoSearchHit>(CONTENIDO_INDEX).search(trimmed, {
    limit: options.limit ?? 8,
  })

  return {
    query: trimmed,
    hits: result.hits,
    estimatedTotalHits: result.estimatedTotalHits ?? result.hits.length,
    processingTimeMs: result.processingTimeMs,
  }
}
