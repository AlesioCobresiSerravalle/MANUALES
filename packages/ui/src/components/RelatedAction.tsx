import Link from 'next/link'

export interface RelatedActionProps {
  label: string
  href: string
  description?: string
}

export function RelatedAction({ label, href, description }: RelatedActionProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
    >
      <span>
        <span className="font-medium">{label}</span>
        {description && <span className="block text-xs text-slate-500">{description}</span>}
      </span>
      <span aria-hidden="true" className="text-slate-400">
        →
      </span>
    </Link>
  )
}
