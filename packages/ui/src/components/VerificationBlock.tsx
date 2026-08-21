export interface VerificationBlockProps {
  resultadoEsperado?: string | null
  comprobaciones?: string[] | null
}

export function VerificationBlock({ resultadoEsperado, comprobaciones }: VerificationBlockProps) {
  if (!resultadoEsperado && !comprobaciones?.length) return null

  return (
    <section aria-label="Resultado esperado" className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-4">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">Deberías ver</p>
      {resultadoEsperado && <p className="text-sm leading-relaxed text-slate-800">{resultadoEsperado}</p>}
      {comprobaciones && comprobaciones.length > 0 && (
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {comprobaciones.map((item, index) => (
            <li key={index} className="flex items-start gap-1.5">
              <span aria-hidden="true" className="text-emerald-700">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
