import { forwardRef } from 'react'

export interface SearchSuggestionItem {
  id: string | number
  label: string
  description?: string
  href: string
}

export interface SearchSuggestionProps {
  item: SearchSuggestionItem
  active: boolean
  onSelect: () => void
  id: string
}

// Representa una interpretación de búsqueda (sección 16). Es un <li>
// enfocable por teclado — la navegación con flechas la controla SearchBar
// vía aria-activedescendant, no el foco real del DOM (así Enter/flechas
// siguen funcionando desde el input).
export const SearchSuggestion = forwardRef<HTMLLIElement, SearchSuggestionProps>(function SearchSuggestion(
  { item, active, onSelect, id },
  ref,
) {
  return (
    <li
      ref={ref}
      id={id}
      role="option"
      aria-selected={active}
      onMouseDown={(event) => {
        event.preventDefault()
        onSelect()
      }}
      className={`cursor-pointer rounded-md px-3 py-2 text-sm ${
        active ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'
      }`}
    >
      <span className="block font-medium">{item.label}</span>
      {item.description && <span className="block text-xs text-slate-500">{item.description}</span>}
    </li>
  )
})
