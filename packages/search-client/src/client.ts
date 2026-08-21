import { Meilisearch } from 'meilisearch'

export interface SelexSearchClientOptions {
  host: string
  apiKey?: string
}

// Cliente tipado para el índice de Meilisearch del Centro de Ayuda
// (Estructura_SELEX_v2.md sección 5). No confundir con el módulo real
// de SELEX "Gestión de Búsquedas" (ver Manual Operativo).
//
// Este cliente se instancia solo del lado del servidor (apps/web/lib o el
// route handler de búsqueda): la API key de Meilisearch nunca debe llegar
// al navegador (ver Estructura_SELEX_v2.md sección 5 y CLAUDE.md).
export function createSearchClient(options: SelexSearchClientOptions): Meilisearch {
  return new Meilisearch({
    host: options.host,
    apiKey: options.apiKey,
  })
}

export type { Meilisearch }
