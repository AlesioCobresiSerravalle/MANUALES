import { NextResponse, type NextRequest } from 'next/server'

import { search, SearchUnavailableError } from '@/lib/search'

// Único punto donde el navegador toca la búsqueda: la API key de
// Meilisearch se queda en el servidor (ver lib/search/index.ts).
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? ''
  const limitParam = request.nextUrl.searchParams.get('limit')
  const limit = limitParam ? Number(limitParam) : undefined

  try {
    const result = await search(q, limit)
    return NextResponse.json(result)
  } catch (error) {
    const unavailable = error instanceof SearchUnavailableError
    return NextResponse.json(
      { query: q, hits: [], estimatedTotalHits: 0, processingTimeMs: 0 },
      { status: unavailable ? 503 : 500 },
    )
  }
}
