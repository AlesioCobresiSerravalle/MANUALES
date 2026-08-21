import type { CollectionConfig } from 'payload'

import { NIVEL_DIFICULTAD_OPTIONS, SIMULATION_MODES, TIPO_ERROR_OPTIONS } from '../fields/enums'
import { slugifyHook } from '../fields/slugify'
import { demoFlagField } from '../fields/demoFlag'
import { publishedOrLoggedIn } from '../access/publishedOrLoggedIn'

// Definición versionable de una práctica interactiva (sección 9.2 de la
// Estructura v2: escenario → estado inicial → objetivo → acciones →
// transición → feedback → nuevo estado). packages/simulator-engine
// construye la máquina XState en runtime a partir de `estados` + `acciones`.
// No es el simulador visual — solo el modelo de datos que lo alimenta.
export const Simulacion: CollectionConfig = {
  slug: 'simulaciones',
  labels: {
    singular: 'Simulación',
    plural: 'Simulaciones',
  },
  admin: {
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'modo', 'contenidoRelacionado', '_status'],
  },
  access: {
    read: publishedOrLoggedIn,
  },
  versions: {
    drafts: true,
  },
  fields: [
    demoFlagField,
    { name: 'nombre', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      hooks: { beforeValidate: [slugifyHook('nombre')] },
    },
    { name: 'descripcion', type: 'textarea' },
    {
      name: 'objetivo',
      type: 'textarea',
      required: true,
      admin: { description: 'Texto que ve el usuario al empezar la práctica (sección 9.4 "Objetivo").' },
    },
    {
      name: 'contenidoRelacionado',
      type: 'relationship',
      relationTo: 'contenidos',
      index: true,
    },
    {
      name: 'pantallaInicial',
      type: 'relationship',
      relationTo: 'pantallas',
    },
    {
      name: 'modo',
      type: 'select',
      required: true,
      options: SIMULATION_MODES,
    },
    {
      name: 'dificultad',
      type: 'select',
      options: NIVEL_DIFICULTAD_OPTIONS,
    },
    {
      name: 'estadoInicial',
      type: 'text',
      required: true,
      admin: { description: 'Clave del estado con el que arranca la máquina (debe existir en "estados").' },
    },
    {
      name: 'estados',
      type: 'array',
      required: true,
      minRows: 1,
      admin: { description: 'Estados posibles de la simulación (sección 9.5).' },
      fields: [
        { name: 'clave', type: 'text', required: true, admin: { description: 'Identificador único dentro de esta simulación, ej. "documento_abierto".' } },
        { name: 'nombre', type: 'text', required: true },
        { name: 'descripcion', type: 'textarea' },
        { name: 'esFinal', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'acciones',
      type: 'array',
      required: true,
      minRows: 1,
      admin: {
        description:
          'Acciones posibles, con su transición y feedback (sección 9.2/9.6/9.7: desde → hacia, correcta o no, tipo de error si corresponde).',
      },
      fields: [
        { name: 'clave', type: 'text', required: true },
        { name: 'etiqueta', type: 'text', required: true },
        { name: 'desde', type: 'text', required: true, admin: { description: 'Clave del estado de origen.' } },
        { name: 'hacia', type: 'text', required: true, admin: { description: 'Clave del estado resultante.' } },
        { name: 'correcta', type: 'checkbox', defaultValue: true },
        { name: 'feedback', type: 'textarea', required: true },
        {
          name: 'tipoError',
          type: 'select',
          options: TIPO_ERROR_OPTIONS,
          admin: { condition: (_, siblingData) => siblingData?.correcta === false },
        },
      ],
    },
    {
      name: 'pistas',
      type: 'array',
      admin: { description: 'Pistas escalonadas (sección 9.8).' },
      fields: [
        { name: 'orden', type: 'number', required: true },
        { name: 'texto', type: 'textarea', required: true },
      ],
    },
    {
      name: 'condicionFinalizacion',
      type: 'textarea',
      admin: {
        description:
          'Descripción legible de cuándo se da por completada la práctica (además de los estados marcados como "esFinal").',
      },
    },
  ],
}
