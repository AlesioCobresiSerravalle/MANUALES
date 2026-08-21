// Accesos rápidos de la Home (Estructura_SELEX_v2.md sección 4, punto 3).
// Es un conjunto curado y distinto de las 8 Secciones reales de SELEX
// ("Pases y asignaciones" cruza Trámites + Documentación; no es una
// Sección propia) — por eso, a diferencia de "Explorar SELEX", esto sí se
// define acá en vez de derivarse 1:1 de la colección `secciones`.
//
// Todavía no existen páginas por sección ("Explorador" completo — fuera
// de alcance de esta fase), así que cada acceso degrada a una búsqueda
// real sobre esa palabra clave en vez de a una página vacía o rota.
export interface QuickAction {
  title: string
  description: string
  query: string
  icon: string
  requiresRole?: 'administrativo'
}

export const QUICK_ACTIONS: QuickAction[] = [
  { title: 'Trámites', description: 'Iniciar, caratular y gestionar expedientes.', query: 'trámites', icon: '📄' },
  {
    title: 'Documentación',
    description: 'Firmar, sellar, revisar y foliar documentos.',
    query: 'documentación',
    icon: '✍️',
  },
  {
    title: 'Pases y asignaciones',
    description: 'Circulación de un trámite entre áreas y usuarios.',
    query: 'pases y asignaciones',
    icon: '↪️',
  },
  { title: 'Búsquedas', description: 'Localizar trámites y documentos.', query: 'búsquedas', icon: '🔎' },
  { title: 'Analíticas', description: 'Indicadores de gestión y estadísticas.', query: 'analíticas', icon: '📊' },
  {
    title: 'Administración',
    description: 'Gestión de Áreas, Usuarios y Procesos Administrativos.',
    query: 'administración',
    icon: '🛠️',
    requiresRole: 'administrativo',
  },
]

// Sin autenticación pública todavía, nadie tiene un rol conocido: se
// filtran los accesos condicionados por rol en vez de inventar
// personalización (punto 5.C del pedido de Fase 3).
export function visibleQuickActions(userRole?: string): QuickAction[] {
  return QUICK_ACTIONS.filter((action) => !action.requiresRole || action.requiresRole === userRole)
}
