import Link from 'next/link'

export interface CommonCaseCardProps {
  title: string
  href: string
  kind: 'operacion' | 'problema'
  description?: string
}

// Diferencia visualmente "quiero hacer algo" (operación) de "algo salió
// mal" (problema) — sección 11 de la Estructura v2.
export function CommonCaseCard({ title, href, kind, description }: CommonCaseCardProps) {
  const isProblema = kind === 'problema'
  return (
    <Link
      href={href}
      className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-white px-3.5 py-3 text-sm transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
    >
      <span aria-hidden="true" className={isProblema ? 'text-amber-600' : 'text-slate-400'}>
        {isProblema ? '⚠' : '→'}
      </span>
      <span>
        <span className="font-medium text-slate-900">{title}</span>
        {description && <span className="block text-slate-500">{description}</span>}
      </span>
    </Link>
  )
}
