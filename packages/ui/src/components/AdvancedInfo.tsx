export interface AdvancedInfoSection {
  label: string
  items: string[]
}

export interface AdvancedInfoProps {
  title?: string
  sections: AdvancedInfoSection[]
}

// Capa 3 del revelado progresivo (sección 2.2): permisos, estados,
// excepciones, consecuencias. Colapsada por defecto, sin JS propio —
// <details>/<summary> nativo da foco/teclado gratis.
export function AdvancedInfo({ title = 'Más información', sections }: AdvancedInfoProps) {
  const visibleSections = sections.filter((section) => section.items.length > 0)
  if (visibleSections.length === 0) return null

  return (
    <details className="group rounded-lg border border-slate-200">
      <summary className="cursor-pointer list-none px-4 py-3 font-medium text-slate-800 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-90">
            ›
          </span>
          {title}
        </span>
      </summary>
      <div className="space-y-4 border-t border-slate-100 px-4 py-4">
        {visibleSections.map((section) => (
          <div key={section.label}>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{section.label}</p>
            <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
              {section.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  )
}
