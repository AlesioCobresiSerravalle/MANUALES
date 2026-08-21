import Link from 'next/link'
import type { ReactNode } from 'react'

export interface QuickActionCardProps {
  title: string
  description?: string
  href: string
  icon?: ReactNode
}

export function QuickActionCard({ title, description, href, icon }: QuickActionCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
    >
      <div className="flex items-center gap-2.5">
        {icon && (
          <span aria-hidden="true" className="text-xl">
            {icon}
          </span>
        )}
        <span className="font-medium text-slate-900">{title}</span>
      </div>
      {description && <p className="text-sm text-slate-500">{description}</p>}
    </Link>
  )
}
