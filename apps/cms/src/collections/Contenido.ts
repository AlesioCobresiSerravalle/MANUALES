import type { CollectionConfig } from 'payload'

import {
  CONTENT_TYPES,
  CRITICIDAD_OPTIONS,
  FUENTE_MANUAL_OPTIONS,
  INTENT_TYPES,
  NIVEL_DIFICULTAD_OPTIONS,
  SELEX_ROLES,
  SIMULATION_MODES,
} from '../fields/enums'
import { slugifyHook } from '../fields/slugify'
import { demoFlagField } from '../fields/demoFlag'
import { publishedOrLoggedIn } from '../access/publishedOrLoggedIn'
import { removeContenidoFromMeilisearch, syncContenidoToMeilisearch } from '../search/syncContenido'

// Entidad central del modelo de conocimiento (Estructura_SELEX_v2.md,
// sección 15). Traducción directa de los 10 grupos de campos del modelo
// conceptual, organizados en tabs para que el panel de Payload sea
// entendible. Decisiones de adaptación documentadas en cada comentario
// puntual y en CLAUDE.md.
export const Contenido: CollectionConfig = {
  slug: 'contenidos',
  labels: {
    singular: 'Contenido',
    plural: 'Contenidos',
  },
  admin: {
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'tipoContenido', 'seccion', '_status'],
    description:
      'Unidad de conocimiento reutilizable (respuesta rápida + tutorial + info ampliada conviven en el mismo registro — sección 1 de la Estructura v2, "una única fuente de contenido").',
  },
  access: {
    read: publishedOrLoggedIn,
  },
  versions: {
    // "Estado editorial" y "versión" del modelo conceptual (sección 15,
    // grupo Trazabilidad) se resuelven nativamente con el sistema de
    // borradores/versiones de Payload en vez de un select propio: es la
    // recomendación explícita de Arquitectura_Infraestructura_SELEX.md
    // ("Tiene control de versiones/borradores... que cubre directamente
    // los campos 'versión', 'estado editorial'... sin modelarlos a mano").
    drafts: true,
  },
  hooks: {
    afterChange: [syncContenidoToMeilisearch],
    afterDelete: [removeContenidoFromMeilisearch],
  },
  fields: [
    demoFlagField,
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identidad',
          fields: [
            { name: 'titulo', type: 'text', required: true },
            { name: 'tituloCorto', type: 'text' },
            {
              name: 'slug',
              type: 'text',
              required: true,
              unique: true,
              index: true,
              hooks: { beforeValidate: [slugifyHook('titulo')] },
            },
            { name: 'descripcion', type: 'textarea', admin: { description: 'Resumen breve del contenido.' } },
            {
              name: 'tipoContenido',
              type: 'select',
              required: true,
              options: CONTENT_TYPES,
            },
          ],
        },
        {
          label: 'Clasificación',
          fields: [
            {
              name: 'seccion',
              type: 'relationship',
              relationTo: 'secciones',
              required: true,
              index: true,
            },
            {
              name: 'pantalla',
              type: 'relationship',
              relationTo: 'pantallas',
              admin: {
                description:
                  'Pantalla principal a la que corresponde este contenido, si aplica a una vista puntual.',
              },
            },
            {
              name: 'rolAplicable',
              type: 'select',
              hasMany: true,
              options: SELEX_ROLES,
              admin: {
                description: 'Catálogo real de roles de SELEX — no usar una etiqueta genérica.',
              },
            },
            { name: 'categoria', type: 'text' },
            { name: 'subcategoria', type: 'text' },
            {
              name: 'nivelDificultad',
              type: 'select',
              options: NIVEL_DIFICULTAD_OPTIONS,
            },
            {
              name: 'criticidad',
              type: 'select',
              options: CRITICIDAD_OPTIONS,
            },
          ],
        },
        {
          label: 'Búsqueda',
          fields: [
            { name: 'palabrasClave', type: 'text', hasMany: true },
            { name: 'sinonimos', type: 'text', hasMany: true },
            {
              name: 'nombresHistoricos',
              type: 'text',
              hasMany: true,
              admin: {
                description: 'Nombres/términos alternativos con los que se conoció esta acción o pantalla.',
              },
            },
            { name: 'expresionesNaturales', type: 'text', hasMany: true },
            { name: 'verbosAsociados', type: 'text', hasMany: true },
            { name: 'preguntasFrecuentes', type: 'text', hasMany: true },
            {
              name: 'intenciones',
              type: 'select',
              hasMany: true,
              options: INTENT_TYPES,
            },
          ],
        },
        {
          label: 'Respuesta rápida',
          fields: [
            { name: 'respuestaRapida', type: 'richText' },
            { name: 'rutaResumida', type: 'text', admin: { description: 'Ej.: "Gestión de Documentación → Firmas pendientes".' } },
            { name: 'advertenciaCritica', type: 'textarea' },
          ],
        },
        {
          label: 'Procedimiento',
          fields: [
            { name: 'requisitos', type: 'text', hasMany: true },
            {
              name: 'pasos',
              type: 'array',
              admin: {
                description: 'Pasos ordenados. El orden del array define el orden del procedimiento.',
              },
              fields: [
                { name: 'titulo', type: 'text', required: true },
                { name: 'instruccion', type: 'textarea', required: true },
                { name: 'captura', type: 'upload', relationTo: 'media' },
                { name: 'advertencia', type: 'textarea' },
              ],
            },
            { name: 'resultadoEsperado', type: 'textarea' },
            { name: 'comprobaciones', type: 'text', hasMany: true },
            {
              name: 'erroresFrecuentes',
              type: 'array',
              fields: [
                { name: 'sintoma', type: 'text', required: true },
                { name: 'solucion', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Información ampliada',
          fields: [
            { name: 'explicacion', type: 'richText' },
            { name: 'condiciones', type: 'text', hasMany: true },
            { name: 'permisos', type: 'text', hasMany: true },
            { name: 'estados', type: 'text', hasMany: true },
            { name: 'excepciones', type: 'text', hasMany: true },
            { name: 'consecuencias', type: 'text', hasMany: true },
          ],
        },
        {
          label: 'Multimedia',
          fields: [
            {
              name: 'multimedia',
              type: 'array',
              admin: {
                description: 'Capturas, diagramas y videos asociados (consolidado en un único array tipado para no repetir tres campos casi idénticos).',
              },
              fields: [
                {
                  name: 'tipo',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Captura', value: 'captura' },
                    { label: 'Diagrama', value: 'diagrama' },
                    { label: 'Video', value: 'video' },
                  ],
                },
                { name: 'archivo', type: 'upload', relationTo: 'media' },
                { name: 'descripcion', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Interactividad',
          fields: [
            {
              name: 'tutorialAsociado',
              type: 'relationship',
              relationTo: 'contenidos',
              admin: {
                description:
                  'Solo si este contenido NO es en sí mismo el tutorial (ej. un artículo conceptual que remite a un tutorial aparte).',
              },
            },
            {
              name: 'modoSimulacion',
              type: 'select',
              options: SIMULATION_MODES,
            },
            {
              name: 'hotspotsRelacionados',
              type: 'join',
              collection: 'hotspots',
              on: 'contenidoRelacionado',
            },
            {
              name: 'simulacionesRelacionadas',
              type: 'join',
              collection: 'simulaciones',
              on: 'contenidoRelacionado',
            },
          ],
        },
        {
          label: 'Relaciones',
          fields: [
            {
              name: 'relacionesSalientes',
              type: 'join',
              collection: 'relaciones',
              on: 'origen',
              // Los campos `join` tienen su propio maxDepth (default 1),
              // independiente del `depth` de la query externa: con 1 no
              // alcanza para poblar Relacion.destino (necesita un hop
              // más). Sin esto, el frontend público recibe solo el ID de
              // destino y no puede armar NextActions con título/slug reales.
              maxDepth: 2,
              admin: {
                description:
                  'Relaciones que salen de este contenido (requisito previo, siguiente acción, relacionado, etc.). Se administran desde la colección Relacion, no acá — evita duplicar el mismo vínculo en dos lugares.',
              },
            },
            {
              name: 'relacionesEntrantes',
              type: 'join',
              collection: 'relaciones',
              on: 'destino',
              maxDepth: 2,
              admin: {
                description: 'Relaciones que apuntan hacia este contenido desde otros.',
              },
            },
          ],
        },
        {
          label: 'Trazabilidad',
          fields: [
            {
              name: 'fuenteManual',
              type: 'select',
              options: FUENTE_MANUAL_OPTIONS,
              admin: {
                description:
                  'Reemplaza los campos duplicados "manual de origen" (Clasificación) y "manual" (Trazabilidad) del modelo conceptual — un único campo de fuente.',
              },
            },
            {
              name: 'seccionManual',
              type: 'text',
              admin: {
                description: 'Título exacto de la sección del manual de origen, para referencia cruzada directa.',
              },
            },
            { name: 'fechaValidacion', type: 'date' },
            { name: 'versionSelex', type: 'text' },
            { name: 'responsableEditorial', type: 'relationship', relationTo: 'users' },
            { name: 'requiereRevision', type: 'checkbox', defaultValue: false },
          ],
        },
      ],
    },
  ],
}
