import { payloadFind } from './client'
import type { ContenidoPublic, SeccionPublic } from './types'

// Todas estas queries dependen únicamente del control de acceso de Payload
// (`publishedOrLoggedIn` en apps/cms) para no mostrar drafts — no
// duplicamos el filtro `_status` acá porque el servidor ya lo aplica de
// forma autoritativa a cualquier request sin sesión.

export async function fetchContenidoBySlug(slug: string): Promise<ContenidoPublic | null> {
  const result = await payloadFind<ContenidoPublic>('contenidos', {
    'where[slug][equals]': slug,
    depth: 2,
    limit: 1,
  })
  return result.docs[0] ?? null
}

export async function fetchSecciones(): Promise<SeccionPublic[]> {
  const result = await payloadFind<SeccionPublic>('secciones', {
    sort: 'orden',
    limit: 50,
    depth: 0,
  })
  return result.docs
}

export async function fetchContenidosPorTipo(
  tipos: string[],
  limit = 6,
): Promise<ContenidoPublic[]> {
  const result = await payloadFind<ContenidoPublic>('contenidos', {
    'where[tipoContenido][in]': tipos.join(','),
    limit,
    depth: 1,
    sort: '-updatedAt',
  })
  return result.docs
}
