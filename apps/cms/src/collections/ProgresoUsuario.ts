import type { CollectionConfig } from 'payload'

// Registro liviano de progreso (sección 12 de la Estructura v2: "continuar
// donde dejaste", nada de puntajes/rachas/porcentaje global — 17.11). Se
// modela como log de eventos append-only (una fila por interacción), no
// como una única fila por usuario con banderas booleanas: así se puede
// reconstruir "último punto visitado" ordenando por fecha sin perder
// historial ni necesitar lógica de agregación todavía.
export const ProgresoUsuario: CollectionConfig = {
  slug: 'progreso-usuarios',
  labels: {
    singular: 'Progreso de usuario',
    plural: 'Progreso de usuarios',
  },
  admin: {
    useAsTitle: 'tipoEvento',
    defaultColumns: ['usuario', 'tipoEvento', 'contenido', 'fecha'],
    description: 'Log de interacciones por usuario. No implementa puntajes ni estadísticas — solo "continuar donde dejaste".',
  },
  fields: [
    {
      name: 'usuario',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
    },
    {
      name: 'tipoEvento',
      type: 'select',
      required: true,
      options: [
        { label: 'Contenido consultado', value: 'contenido_consultado' },
        { label: 'Tutorial iniciado', value: 'tutorial_iniciado' },
        { label: 'Tutorial completado', value: 'tutorial_completado' },
        { label: 'Simulación iniciada', value: 'simulacion_iniciada' },
        { label: 'Simulación completada', value: 'simulacion_completada' },
      ],
    },
    {
      name: 'contenido',
      type: 'relationship',
      relationTo: 'contenidos',
    },
    {
      name: 'simulacion',
      type: 'relationship',
      relationTo: 'simulaciones',
    },
    {
      name: 'ultimoPuntoVisitado',
      type: 'text',
      admin: {
        description: 'Ej. "paso 3 de 6" o la clave del estado de la simulación en el que quedó.',
      },
    },
    {
      name: 'fecha',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
  ],
}
