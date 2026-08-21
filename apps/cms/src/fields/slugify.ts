import type { FieldHook } from 'payload'

/**
 * Genera el slug a partir de `sourceField` (por defecto "nombre"/"titulo")
 * cuando el usuario no lo completa a mano. Reutilizado por Seccion,
 * Pantalla, Contenido y Simulacion para no repetir la misma lógica cuatro
 * veces.
 */
export function slugifyHook(sourceField: string): FieldHook {
  return ({ value, data }) => {
    if (value) return value
    const source = data?.[sourceField]
    if (typeof source !== 'string' || source.length === 0) return value
    return source
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
}
