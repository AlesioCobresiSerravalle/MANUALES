import type { Field } from 'payload'

/**
 * Campo reutilizable para marcar registros cargados por el seed script
 * (punto 13 del pedido: "dejar claramente identificados los datos
 * demo/desarrollo"). Se agrega, con `spread`, a las colecciones que
 * participan del vertical slice de ejemplo.
 */
export const demoFlagField: Field = {
  name: 'demo',
  type: 'checkbox',
  defaultValue: false,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Dato de ejemplo cargado por pnpm seed. Reemplazar por contenido editorial real.',
  },
}
