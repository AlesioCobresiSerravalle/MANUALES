import type { ContenidoPublic } from './payload/types'

// Sugerencias de búsqueda de la Home: se derivan de contenido real
// (expresiones naturales / preguntas frecuentes ya cargadas en Payload),
// nunca de texto inventado (Estructura_SELEX_v2.md sección 4, punto B).
export function deriveExampleQueries(contenidos: ContenidoPublic[], max = 3): string[] {
  const pool: string[] = []
  for (const contenido of contenidos) {
    pool.push(...(contenido.expresionesNaturales ?? []))
    pool.push(...(contenido.preguntasFrecuentes ?? []))
  }

  const seen = new Set<string>()
  const result: string[] = []
  for (const raw of pool) {
    const trimmed = raw.trim()
    if (!trimmed || seen.has(trimmed.toLowerCase())) continue
    seen.add(trimmed.toLowerCase())
    result.push(trimmed)
    if (result.length >= max) break
  }
  return result
}
