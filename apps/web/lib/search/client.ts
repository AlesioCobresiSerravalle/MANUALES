import type { SearchSuggestionItem } from '@selex/ui'

interface SearchApiResponse {
  hits: {
    id: number
    titulo: string
    slug: string
    seccion: string
    tipoContenido: string
  }[]
}

// Fetcher usado desde el navegador (SearchBar): pega solo a nuestra propia
// ruta interna, nunca a Meilisearch directamente — la API key vive
// exclusivamente en el servidor (apps/web/lib/search/index.ts).
export async function fetchSearchSuggestions(
  query: string,
  signal: AbortSignal,
): Promise<SearchSuggestionItem[]> {
  if (!query.trim()) return []

  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=6`, { signal })
  if (!res.ok) {
    throw new Error(`La búsqueda respondió con estado ${res.status}`)
  }

  const data = (await res.json()) as SearchApiResponse
  return data.hits.map((hit) => ({
    id: hit.id,
    label: hit.titulo,
    description: hit.seccion || undefined,
    href: `/ayuda/${hit.slug}`,
  }))
}
