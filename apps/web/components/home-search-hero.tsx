'use client'

import { SearchBar } from '@selex/ui'
import { useRouter } from 'next/navigation'

import { fetchSearchSuggestions } from '@/lib/search/client'

export function HomeSearchHero({ exampleQueries }: { exampleQueries: string[] }) {
  const router = useRouter()

  return (
    <SearchBar
      placeholder="Ej.: ¿Dónde veo lo que tengo para firmar?"
      exampleQueries={exampleQueries}
      autoFocus
      fetchSuggestions={fetchSearchSuggestions}
      onSubmit={(query) => router.push(`/resultados?q=${encodeURIComponent(query)}`)}
      onSelectSuggestion={(item) => router.push(item.href)}
    />
  )
}
