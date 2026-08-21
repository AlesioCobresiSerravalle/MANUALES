import Link from 'next/link'

export interface ContinueCardProps {
  titulo: string
  href: string
  pasoActual?: number
  pasoTotal?: number
}

// Sección 12: "continuar donde dejaste", sin porcentaje global ni
// gamificación. El propio Home decide si renderiza este componente —
// nunca debe mostrarse a un usuario sin actividad previa.
export function ContinueCard({ titulo, href, pasoActual, pasoTotal }: ContinueCardProps) {
  return (
    <section aria-label="Continuar" className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Continuar</p>
      <Link
        href={href}
        className="mt-1 flex items-center justify-between gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <span>
          <span className="block font-medium text-slate-900">{titulo}</span>
          {pasoActual && pasoTotal && (
            <span className="block text-sm text-slate-500">
              Paso {pasoActual} de {pasoTotal}
            </span>
          )}
        </span>
        <span aria-hidden="true" className="text-slate-400">
          →
        </span>
      </Link>
    </section>
  )
}
