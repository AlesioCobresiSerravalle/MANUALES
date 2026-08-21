import type { Access } from 'payload'

/**
 * Control de acceso de lectura para colecciones con `versions.drafts`.
 * Un usuario autenticado (panel de Payload) ve todo, incluidos los
 * borradores. Una request pública/anónima (apps/web) solo puede leer
 * documentos `_status: 'published'` — los drafts nunca deben aparecer en
 * el Centro de Ayuda público.
 */
export const publishedOrLoggedIn: Access = ({ req: { user } }) => {
  if (user) return true
  return {
    _status: {
      equals: 'published',
    },
  }
}
