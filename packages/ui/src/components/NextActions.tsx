import { RelatedAction, type RelatedActionProps } from './RelatedAction'

export interface NextActionsProps {
  actions: RelatedActionProps[]
}

// Máximo tres acciones (sección 13 de la Estructura v2). El corte a 3 se
// aplica acá para que ningún consumidor tenga que acordarse de hacerlo.
export function NextActions({ actions }: NextActionsProps) {
  const limited = actions.slice(0, 3)
  if (limited.length === 0) return null

  return (
    <section aria-label="Qué querés hacer ahora">
      <p className="mb-2 text-sm font-semibold text-slate-900">¿Qué querés hacer ahora?</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {limited.map((action, index) => (
          // Dos relaciones distintas pueden apuntar al mismo destino
          // (ej. "relacionado" y "siguiente_accion" hacia el mismo
          // contenido) — el href solo no alcanza como key.
          <RelatedAction key={`${action.href}-${index}`} {...action} />
        ))}
      </div>
    </section>
  )
}
