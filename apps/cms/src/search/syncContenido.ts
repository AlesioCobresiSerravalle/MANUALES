import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { createSearchClient } from '@selex/search-client'

const INDEX_NAME = 'contenido'

function getClient() {
  const host = process.env.MEILISEARCH_HOST
  if (!host) return null
  return createSearchClient({
    host,
    apiKey: process.env.MEILISEARCH_API_KEY,
  })
}

// Documento indexable mínimo (Estructura_SELEX_v2.md sección 5.9 —
// "no debería indexarse únicamente el texto visible"). Sin ranking ni
// detección de intención todavía: eso es una fase posterior (sección 5.4/5.5).
type ContenidoDoc = {
  id: string | number
  titulo?: string | null
  slug?: string | null
  descripcion?: string | null
  palabrasClave?: string[] | null
  sinonimos?: string[] | null
  expresionesNaturales?: string[] | null
  preguntasFrecuentes?: string[] | null
  tipoContenido?: string | null
  seccion?: string | number | { id: string | number; nombre?: string } | null
  _status?: string
}

// Solo se indexa contenido publicado — un borrador no debería aparecer
// en el buscador todavía (coherente con versions.drafts de Payload).
export const syncContenidoToMeilisearch: CollectionAfterChangeHook<ContenidoDoc> = async ({
  doc,
  req,
}) => {
  const client = getClient()
  if (!client) return doc

  if (doc._status && doc._status !== 'published') {
    await client.index(INDEX_NAME).deleteDocument(doc.id).catch(() => undefined)
    return doc
  }

  let seccionNombre: string | undefined
  const seccionRef = doc.seccion
  if (seccionRef && typeof seccionRef === 'object' && 'nombre' in seccionRef) {
    seccionNombre = seccionRef.nombre
  } else if (seccionRef) {
    const seccion = await req.payload
      .findByID({ collection: 'secciones', id: seccionRef as string | number, depth: 0 })
      .catch(() => null)
    seccionNombre = seccion?.nombre
  }

  await client.index(INDEX_NAME).addDocuments([
    {
      id: doc.id,
      titulo: doc.titulo ?? '',
      slug: doc.slug ?? '',
      descripcion: doc.descripcion ?? '',
      palabrasClave: doc.palabrasClave ?? [],
      sinonimos: doc.sinonimos ?? [],
      expresionesNaturales: doc.expresionesNaturales ?? [],
      preguntasFrecuentes: doc.preguntasFrecuentes ?? [],
      tipoContenido: doc.tipoContenido ?? '',
      seccion: seccionNombre ?? '',
    },
  ])

  return doc
}

export const removeContenidoFromMeilisearch: CollectionAfterDeleteHook<ContenidoDoc> = async ({
  doc,
}) => {
  const client = getClient()
  if (!client) return doc
  await client.index(INDEX_NAME).deleteDocument(doc.id).catch(() => undefined)
  return doc
}
