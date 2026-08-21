'use client'

import { SearchBar } from '@selex/ui'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { fetchSearchSuggestions } from '@/lib/search/client'

// Navegación principal deliberadamente chica (Estructura_SELEX_v2.md
// sección 3): Inicio / Casos frecuentes / Explorar SELEX / buscador. Nunca
// "Buscar" a secas — se confundiría con el módulo real de SELEX "Gestión
// de Búsquedas".
export function SiteHeader() {
  const router = useRouter()

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0 text-lg font-semibold tracking-tight text-slate-900">
          SELEX <span className="text-blue-700">Ayuda</span>
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-4 text-sm text-slate-600">
          <Link href="/" className="rounded-sm hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Inicio
          </Link>
          <Link href="/#casos-frecuentes" className="rounded-sm hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Casos frecuentes
          </Link>
          <Link href="/#explorar-selex" className="rounded-sm hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Explorar SELEX
          </Link>
        </nav>

        <div className="w-full sm:ml-auto sm:w-80">
          <SearchBar
            placeholder="¿Qué necesitás hacer?"
            fetchSuggestions={fetchSearchSuggestions}
            onSubmit={(query) => router.push(`/resultados?q=${encodeURIComponent(query)}`)}
            onSelectSuggestion={(item) => router.push(item.href)}
          />
        </div>
      </div>
    </header>
  )
}
