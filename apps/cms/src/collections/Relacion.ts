import type { CollectionBeforeValidateHook, CollectionConfig } from 'payload'

import { ESTADO_ACTIVO_OPTIONS, RELATION_TYPES } from '../fields/enums'
import { demoFlagField } from '../fields/demoFlag'

const resolveId = (value: unknown): string | number | undefined => {
  if (value && typeof value === 'object' && 'id' in value) {
    return (value as { id: string | number }).id
  }
  return value as string | number | undefined
}

// Evita que un contenido se relacione consigo mismo (sección 13 — "no
// utilizar ciclos que no tengan significado editorial").
const preventSelfRelation: CollectionBeforeValidateHook = ({ data }) => {
  const origen = resolveId(data?.origen)
  const destino = resolveId(data?.destino)
  if (origen && destino && String(origen) === String(destino)) {
    throw new Error('Un contenido no puede relacionarse consigo mismo (origen === destino).')
  }
  return data
}

// Relación tipada entre dos Contenido (sección 9 / 13 de la Estructura v2).
// Vive como colección propia, no como arrays duplicados dentro de
// Contenido — Contenido solo expone campos `join` de solo lectura para
// verlas (ver Contenido.ts, tab "Relaciones").
export const Relacion: CollectionConfig = {
  slug: 'relaciones',
  labels: {
    singular: 'Relación',
    plural: 'Relaciones',
  },
  admin: {
    useAsTitle: 'tipo',
    defaultColumns: ['origen', 'tipo', 'destino', 'estado'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    beforeValidate: [preventSelfRelation],
  },
  fields: [
    demoFlagField,
    {
      name: 'origen',
      type: 'relationship',
      relationTo: 'contenidos',
      required: true,
      index: true,
    },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: RELATION_TYPES,
    },
    {
      name: 'destino',
      type: 'relationship',
      relationTo: 'contenidos',
      required: true,
      index: true,
    },
    {
      name: 'etiqueta',
      type: 'text',
      admin: { description: 'Texto opcional a mostrar en vez de la etiqueta genérica del tipo (ej. "Firma de carátula").' },
    },
    {
      name: 'orden',
      type: 'number',
      defaultValue: 0,
      admin: { description: 'Prioridad de aparición entre relaciones del mismo tipo y origen.' },
    },
    {
      name: 'estado',
      type: 'select',
      defaultValue: 'activa',
      options: ESTADO_ACTIVO_OPTIONS,
    },
  ],
}
