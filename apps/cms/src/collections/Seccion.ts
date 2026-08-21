import type { CollectionConfig } from 'payload'

import { AMBITO_OPTIONS } from '../fields/enums'
import { slugifyHook } from '../fields/slugify'
import { demoFlagField } from '../fields/demoFlag'
import { publishedOrLoggedIn } from '../access/publishedOrLoggedIn'

// Sección real de SELEX (uno de los ocho módulos reales — Estructura v2
// sección 3 "Arquitectura de conocimiento" y sección 10). El "estado
// editorial" no es un campo propio: se maneja con versions.drafts de
// Payload (ver nota en Contenido.ts).
export const Seccion: CollectionConfig = {
  slug: 'secciones',
  labels: {
    singular: 'Sección',
    plural: 'Secciones',
  },
  admin: {
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'ambito', 'orden', '_status'],
    description:
      'Módulos reales de SELEX (Trámites, Documentación, Búsquedas, Gestión de Áreas, etc.). No inventar secciones que no existan en los manuales.',
  },
  // Contenido público del Centro de Ayuda: lectura abierta (igual que
  // Media), escritura restringida a usuarios autenticados por el
  // control de acceso por defecto de Payload.
  access: {
    read: publishedOrLoggedIn,
  },
  versions: {
    drafts: true,
  },
  fields: [
    demoFlagField,
    {
      name: 'nombre',
      type: 'text',
      required: true,
      admin: {
        description: 'Debe coincidir literalmente con el nombre real del módulo en SELEX.',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      hooks: {
        beforeValidate: [slugifyHook('nombre')],
      },
    },
    {
      name: 'descripcion',
      type: 'textarea',
    },
    {
      name: 'ambito',
      type: 'select',
      required: true,
      options: AMBITO_OPTIONS,
      admin: {
        description:
          'Operativo (Trámites, Documentación, Búsquedas, Analíticas, Solicitantes) o Administrativo (Gestión de Áreas/Usuarios/Procesos Administrativos).',
      },
    },
    {
      name: 'orden',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Orden de aparición en Explorar SELEX / accesos rápidos.',
      },
    },
    {
      name: 'icono',
      type: 'text',
      admin: {
        description:
          'Identificador de ícono (p. ej. nombre de un ícono de Lucide). No define el editor visual todavía.',
      },
    },
    {
      name: 'pantallas',
      type: 'join',
      collection: 'pantallas',
      on: 'seccion',
      admin: {
        description: 'Pantallas que pertenecen a esta sección (solo lectura, derivado de Pantalla.seccion).',
      },
    },
    {
      name: 'contenidos',
      type: 'join',
      collection: 'contenidos',
      on: 'seccion',
      admin: {
        description: 'Contenidos clasificados dentro de esta sección (solo lectura).',
      },
    },
    {
      type: 'collapsible',
      label: 'Trazabilidad',
      fields: [
        {
          name: 'fuente',
          type: 'select',
          options: [
            { label: 'Manual Administrativo', value: 'manual_administrativo' },
            { label: 'Manual Operativo', value: 'manual_operativo' },
            { label: 'Estructura_SELEX_v2', value: 'estructura_v2' },
          ],
        },
        {
          name: 'fechaValidacion',
          type: 'date',
        },
        {
          name: 'responsableEditorial',
          type: 'relationship',
          relationTo: 'users',
        },
        {
          name: 'requiereRevision',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
  ],
}
