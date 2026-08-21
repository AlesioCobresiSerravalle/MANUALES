import type { CollectionConfig } from 'payload'

import { ESTADO_VIGENCIA_OPTIONS } from '../fields/enums'
import { slugifyHook } from '../fields/slugify'
import { demoFlagField } from '../fields/demoFlag'
import { publishedOrLoggedIn } from '../access/publishedOrLoggedIn'

// Pantalla o vista real de SELEX. La captura queda desacoplada del texto
// (sección 8 "Mantenimiento" de la Estructura v2): se referencia vía Media,
// no se pega la imagen dentro del contenido textual.
export const Pantalla: CollectionConfig = {
  slug: 'pantallas',
  labels: {
    singular: 'Pantalla',
    plural: 'Pantallas',
  },
  admin: {
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'seccion', 'estadoVigencia', '_status'],
    description: 'Pantallas/vistas reales de SELEX, agrupadas por Sección.',
  },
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
        description: 'Nombre real de la pantalla en SELEX (ej. "Documentos editables").',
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
      name: 'seccion',
      type: 'relationship',
      relationTo: 'secciones',
      required: true,
      index: true,
    },
    {
      name: 'descripcion',
      type: 'textarea',
    },
    {
      name: 'rutaSelex',
      type: 'text',
      admin: {
        description: 'Ruta documentada en el manual, si existe (ej. "/gestion-areas"). Dejar vacío si no está confirmada.',
      },
    },
    {
      name: 'capturaPrincipal',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Puede quedar vacío hasta contar con la captura real — no inventar imágenes.',
      },
    },
    {
      name: 'versionSelex',
      type: 'text',
    },
    {
      name: 'fechaCaptura',
      type: 'date',
    },
    {
      name: 'estadoVigencia',
      type: 'select',
      options: ESTADO_VIGENCIA_OPTIONS,
      defaultValue: 'vigente',
    },
    {
      name: 'hotspots',
      type: 'join',
      collection: 'hotspots',
      on: 'pantalla',
      admin: {
        description: 'Hotspots definidos sobre esta pantalla (solo lectura, derivado de Hotspot.pantalla).',
      },
    },
    {
      name: 'contenidosRelacionados',
      type: 'join',
      collection: 'contenidos',
      on: 'pantalla',
      admin: {
        description: 'Contenidos que referencian esta pantalla (solo lectura, derivado de Contenido.pantalla).',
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
