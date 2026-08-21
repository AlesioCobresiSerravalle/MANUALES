import type { ReactNode } from 'react'

export interface QuickAnswerProps {
  children: ReactNode
  rutaResumida?: string | null
  advertencia?: string | null
}

// Responsabilidad única: resolver antes de profundizar (sección 16 de la
// Estructura v2). Nunca debe competir visualmente con el resto de la
// página — es el primer bloque que se lee.
export function QuickAnswer({ children, rutaResumida, advertencia }: QuickAnswerProps) {
  return (
    <section aria-label="Respuesta rápida" className="rounded-lg border border-blue-100 bg-blue-50/60 p-5">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">Respuesta rápida</p>
      <div className="text-base text-slate-800">{children}</div>
      {rutaResumida && (
        <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
          <span aria-hidden="true">📍</span>
          <code className="rounded bg-white px-1.5 py-0.5 text-[0.85em] text-slate-700">{rutaResumida}</code>
        </p>
      )}
      {advertencia && (
        <p className="mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <span aria-hidden="true">⚠️</span>
          <span>{advertencia}</span>
        </p>
      )}
    </section>
  )
}
