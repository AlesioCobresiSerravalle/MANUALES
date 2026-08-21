import type { CollectionConfig } from 'payload'

import { HOTSPOT_TYPES } from '../fields/enums'
import { demoFlagField } from '../fields/demoFlag'

// Anotación interactiva sobre una captura (sección 8 de la Estructura v2).
// Coordenadas en porcentaje (0-100) para que sean responsive y no dependan
// de la resolución absoluta de la imagen. Todavía no hay editor visual —
// solo el modelo de datos.
export const Hotspot: CollectionConfig = {
  slug: 'hotspots',
  labels: {
    singular: 'Hotspot',
    plural: 'Hotspots',
  },
  admin: {
    useAsTitle: 'etiqueta',
    defaultColumns: ['etiqueta', 'pantalla', 'tipo', 'orden'],
  },
  access: {
    read: () => true,
  },
  fields: [
    demoFlagField,
    {
      name: 'pantalla',
      type: 'relationship',
      relationTo: 'pantallas',
      required: true,
      index: true,
    },
    {
      name: 'captura',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Imagen sobre la que se posiciona el hotspot. Si se deja vacío, se asume la capturaPrincipal de la Pantalla.',
      },
    },
    { name: 'etiqueta', type: 'text', required: true },
    { name: 'descripcion', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'x',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
          admin: { description: 'Posición horizontal, en % del ancho de la imagen.', width: '25%' },
        },
        {
          name: 'y',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
          admin: { description: 'Posición vertical, en % del alto de la imagen.', width: '25%' },
        },
        {
          name: 'ancho',
          type: 'number',
          min: 0,
          max: 100,
          admin: { description: 'Solo para hotspots de área (opcional).', width: '25%' },
        },
        {
          name: 'alto',
          type: 'number',
          min: 0,
          max: 100,
          admin: { description: 'Solo para hotspots de área (opcional).', width: '25%' },
        },
      ],
    },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: HOTSPOT_TYPES,
    },
    {
      name: 'contenidoRelacionado',
      type: 'relationship',
      relationTo: 'contenidos',
    },
    {
      name: 'accion',
      type: 'select',
      defaultValue: 'mostrar_info',
      options: [
        { label: 'Mostrar información', value: 'mostrar_info' },
        { label: 'Navegar al contenido relacionado', value: 'navegar_a_contenido' },
        { label: 'Ninguna', value: 'ninguna' },
      ],
    },
    { name: 'orden', type: 'number', defaultValue: 0 },
    {
      name: 'textoAlternativo',
      type: 'text',
      required: true,
      admin: {
        description: 'Alternativa textual accesible (sección 2.10 / 8 — debe poder navegarse sin señalar el punto).',
      },
    },
  ],
}
