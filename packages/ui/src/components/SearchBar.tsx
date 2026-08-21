'use client'

import { useQuery } from '@tanstack/react-query'
import { useId, useMemo, useRef, useState } from 'react'

import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { SearchSuggestion, type SearchSuggestionItem } from './SearchSuggestion'

export interface SearchBarProps {
  placeholder?: string
  exampleQueries?: string[]
  fetchSuggestions: (query: string, signal: AbortSignal) => Promise<SearchSuggestionItem[]>
  onSubmit: (query: string) => void
  onSelectSuggestion: (item: SearchSuggestionItem) => void
  autoFocus?: boolean
}

// Entrada principal de consultas del Centro de Ayuda (sección 16 — no
// confundir con el módulo real de SELEX "Gestión de Búsquedas"). Debounce
// + cancelación de requests obsoletos vía TanStack Query; navegación
// completa por teclado (flechas/Enter/Escape) con el patrón combobox de
// ARIA.
export function SearchBar({
  placeholder = 'Ej.: ¿Dónde veo lo que tengo para firmar?',
  exampleQueries = [],
  fetchSuggestions,
  onSubmit,
  onSelectSuggestion,
  autoFocus,
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const instanceId = useId()
  const inputId = `selex-search-input${instanceId}`
  const listboxId = `selex-search-listbox${instanceId}`

  const debouncedQuery = useDebouncedValue(query, 250)
  const trimmed = debouncedQuery.trim()

  const { data: suggestions = [], isLoading, isError } = useQuery({
    queryKey: ['search-suggestions', trimmed],
    queryFn: ({ signal }) => fetchSuggestions(trimmed, signal),
    enabled: trimmed.length > 1,
    staleTime: 10_000,
  })

  const showExamples = query.trim().length === 0 && exampleQueries.length > 0
  const visibleExamples = useMemo(() => exampleQueries.slice(0, 3), [exampleQueries])

  function closeDropdown() {
    setOpen(false)
    setActiveIndex(-1)
  }

  function submit(value: string) {
    const clean = value.trim()
    if (!clean) return
    closeDropdown()
    onSubmit(clean)
  }

  function selectSuggestion(item: SearchSuggestionItem) {
    closeDropdown()
    setQuery(item.label)
    onSelectSuggestion(item)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (suggestions.length === 0) return
      setOpen(true)
      setActiveIndex((index) => Math.min(index + 1, suggestions.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const active = activeIndex >= 0 ? suggestions[activeIndex] : undefined
      if (active) {
        selectSuggestion(active)
      } else {
        submit(query)
      }
    } else if (event.key === 'Escape') {
      if (open) {
        event.preventDefault()
        closeDropdown()
      }
    }
  }

  const dropdownVisible = open && trimmed.length > 1

  return (
    <div className="relative w-full">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          submit(query)
        }}
      >
        <label htmlFor={inputId} className="sr-only">
          ¿Qué necesitás hacer?
        </label>
        <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 shadow-sm focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
          <span aria-hidden="true" className="text-slate-400">
            🔍
          </span>
          <input
            id={inputId}
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={dropdownVisible}
            aria-controls={listboxId}
            aria-activedescendant={activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            autoFocus={autoFocus}
            className="w-full border-none bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
            placeholder={placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setOpen(true)
              setActiveIndex(-1)
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => closeDropdown()}
            onKeyDown={handleKeyDown}
          />
        </div>
      </form>

      {dropdownVisible && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Sugerencias de búsqueda"
          className="absolute z-10 mt-1 w-full rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg"
        >
          {isLoading && <li className="px-3 py-2 text-sm text-slate-500">Buscando…</li>}
          {isError && (
            <li className="px-3 py-2 text-sm text-red-700">No pudimos consultar el buscador. Probá de nuevo.</li>
          )}
          {!isLoading && !isError && suggestions.length === 0 && (
            <li className="px-3 py-2 text-sm text-slate-500">Sin resultados para “{trimmed}”.</li>
          )}
          {suggestions.map((item, index) => (
            <SearchSuggestion
              key={item.id}
              id={`${listboxId}-option-${index}`}
              item={item}
              active={index === activeIndex}
              onSelect={() => selectSuggestion(item)}
            />
          ))}
        </ul>
      )}

      {showExamples && (
        <div className="mt-2 flex flex-wrap gap-2">
          {visibleExamples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => {
                setQuery(example)
                submit(example)
              }}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {example}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
