/**
 * Seed reproducible del primer caso real ("vertical slice"): Caratular un
 * trámite. Todo el contenido funcional sale exclusivamente de la sección
 * "Caratulación" (y, para el contenido relacionado, de "Función de firmar
 * documentos" / "Definición de un circuito") de Manual_Operativo_SELEX.md.
 * No se inventan permisos, consecuencias ni capturas.
 *
 * Idempotente: cada entidad se busca por su clave natural (slug, o la
 * combinación de campos que la identifica) antes de crearla, así que
 * correr `pnpm seed` varias veces no duplica nada. Todo registro creado
 * acá queda marcado con `demo: true` para poder identificarlo y borrarlo
 * sin tocar contenido editorial real (ver `pnpm seed:reset`).
 */
import 'dotenv/config'
import { getPayload, type Payload, type RequiredDataFromCollectionSlug } from 'payload'

import config from '../payload.config'
import { richTextFromPlainText } from './richText'

// Nota: se escribe una función por colección (en vez de una única función
// genérica sobre el slug) porque, con `collection` como parámetro de tipo
// genérico, TypeScript no logra resolver los overloads de
// `payload.update`/`payload.create` de Payload sin recurrir a casteos —
// con el slug como literal, en cambio, todo tipa limpio sin `any`.
async function upsertSeccion(payload: Payload, data: RequiredDataFromCollectionSlug<'secciones'> & { slug: string }) {
  const existing = await payload.find({
    collection: 'secciones',
    where: { slug: { equals: data.slug } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    const updated = await payload.update({ collection: 'secciones', id: existing.docs[0].id, data: { ...data, _status: 'published' }, draft: false })
    console.log(`  ↻ secciones/${data.slug} (ya existía, actualizado)`)
    return updated
  }
  const created = await payload.create({ collection: 'secciones', data: { ...data, demo: true, _status: 'published' }, draft: false })
  console.log(`  + secciones/${data.slug} (creado)`)
  return created
}

async function upsertPantalla(payload: Payload, data: RequiredDataFromCollectionSlug<'pantallas'> & { slug: string }) {
  const existing = await payload.find({
    collection: 'pantallas',
    where: { slug: { equals: data.slug } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    const updated = await payload.update({ collection: 'pantallas', id: existing.docs[0].id, data: { ...data, _status: 'published' }, draft: false })
    console.log(`  ↻ pantallas/${data.slug} (ya existía, actualizado)`)
    return updated
  }
  const created = await payload.create({ collection: 'pantallas', data: { ...data, demo: true, _status: 'published' }, draft: false })
  console.log(`  + pantallas/${data.slug} (creado)`)
  return created
}

async function upsertContenido(payload: Payload, data: RequiredDataFromCollectionSlug<'contenidos'> & { slug: string }) {
  const existing = await payload.find({
    collection: 'contenidos',
    where: { slug: { equals: data.slug } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    const updated = await payload.update({ collection: 'contenidos', id: existing.docs[0].id, data: { ...data, _status: 'published' }, draft: false })
    console.log(`  ↻ contenidos/${data.slug} (ya existía, actualizado)`)
    return updated
  }
  const created = await payload.create({ collection: 'contenidos', data: { ...data, demo: true, _status: 'published' }, draft: false })
  console.log(`  + contenidos/${data.slug} (creado)`)
  return created
}

async function upsertSimulacion(payload: Payload, data: RequiredDataFromCollectionSlug<'simulaciones'> & { slug: string }) {
  const existing = await payload.find({
    collection: 'simulaciones',
    where: { slug: { equals: data.slug } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    const updated = await payload.update({ collection: 'simulaciones', id: existing.docs[0].id, data: { ...data, _status: 'published' }, draft: false })
    console.log(`  ↻ simulaciones/${data.slug} (ya existía, actualizado)`)
    return updated
  }
  const created = await payload.create({ collection: 'simulaciones', data: { ...data, demo: true, _status: 'published' }, draft: false })
  console.log(`  + simulaciones/${data.slug} (creado)`)
  return created
}

async function upsertHotspot(payload: Payload, data: RequiredDataFromCollectionSlug<'hotspots'>) {
  const existing = await payload.find({
    collection: 'hotspots',
    where: {
      and: [{ pantalla: { equals: data.pantalla } }, { etiqueta: { equals: data.etiqueta } }],
    },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    console.log(`  ↻ hotspots/${data.etiqueta} (ya existía)`)
    return existing.docs[0]
  }
  const created = await payload.create({ collection: 'hotspots', data: { ...data, demo: true } })
  console.log(`  + hotspots/${data.etiqueta} (creado)`)
  return created
}

async function upsertRelacion(payload: Payload, data: RequiredDataFromCollectionSlug<'relaciones'>) {
  const existing = await payload.find({
    collection: 'relaciones',
    where: {
      and: [
        { origen: { equals: data.origen } },
        { tipo: { equals: data.tipo } },
        { destino: { equals: data.destino } },
      ],
    },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    console.log(`  ↻ relaciones/${data.tipo} (ya existía)`)
    return existing.docs[0]
  }
  const created = await payload.create({ collection: 'relaciones', data: { ...data, demo: true } })
  console.log(`  + relaciones/${data.tipo} (creada)`)
  return created
}

async function run() {
  const payload = await getPayload({ config })

  console.log('\n[1/7] Secciones')
  const seccionTramites = await upsertSeccion(payload, {
    slug: 'gestion-tramites',
    nombre: 'Gestión de Trámites',
    descripcion:
      'Módulo para la visualización y manipulación de trámites en sus diferentes estados.',
    ambito: 'operativo',
    orden: 1,
  })

  const seccionDocumentacion = await upsertSeccion(payload, {
    slug: 'gestion-documentacion',
    nombre: 'Documentación',
    descripcion:
      'Módulo para la visualización, revisión, aprobación, firma y protocolizado de los documentos de un trámite (Gestión de Documentación).',
    ambito: 'operativo',
    orden: 2,
  })

  console.log('\n[2/7] Pantallas')
  const pantallaDetalleTramite = await upsertPantalla(payload, {
    slug: 'detalle-de-tramite',
    nombre: 'Detalle de trámite',
    seccion: seccionTramites.id,
    descripcion:
      'El detalle del trámite ofrece un pantallazo general de este: en qué área se encuentra actualmente, qué usuario lo tiene en su poder, cuál es su asunto, en qué actividad del proceso administrativo se encuentra, entre otros datos.',
    estadoVigencia: 'vigente',
  })

  console.log('\n[3/7] Contenido relacionado (Circuito de un documento)')
  const contenidoCircuito = await upsertContenido(payload, {
    slug: 'circuito-de-un-documento',
    titulo: 'Circuito de un documento',
    tituloCorto: 'Circuito de documento',
    descripcion:
      'Qué actividades (Autor, Firmar, Sellar, Revisar, Foliar) debe cumplir un documento, y en qué orden, antes de poder foliarse.',
    tipoContenido: 'articulo_conceptual',
    seccion: seccionDocumentacion.id,
    palabrasClave: ['circuito', 'cadena de firmas', 'firmar documento'],
    respuestaRapida: richTextFromPlainText(
      'Un circuito define qué actividades —Autor, Firmar, Sellar, Revisar, Foliar— deben cumplirse, y por parte de qué usuarios, para que un documento pueda foliarse dentro del expediente.',
    ),
    explicacion: richTextFromPlainText(
      'Cada actividad del circuito tiene tres estados posibles: Pendiente, En ejecución y Completada. El orden de creación de las actividades define el orden en que deben completarse, y el botón "Foliar" permanece deshabilitado mientras la actividad "Firmar" no se haya completado sobre ese mismo documento.',
    ),
    fuenteManual: 'manual_operativo',
    seccionManual: 'Definición de un circuito',
  })

  console.log('\n[4/7] Contenido — Caratular un trámite')
  const contenidoCaratular = await upsertContenido(payload, {
    slug: 'caratular-un-tramite',
    titulo: 'Caratular un trámite',
    tituloCorto: 'Caratular trámite',
    descripcion:
      'Generar el número de expediente y la carátula de un trámite, convirtiendo la solicitud en expediente.',
    tipoContenido: 'tutorial',
    seccion: seccionTramites.id,
    pantalla: pantallaDetalleTramite.id,
    rolAplicable: ['gestor_expedientes', 'autoridad_area'],
    categoria: 'Trámites',
    criticidad: 'alta',
    palabrasClave: ['caratular', 'caratulación', 'carátula', 'número de expediente'],
    sinonimos: ['generar carátula', 'asignar número de expediente'],
    expresionesNaturales: ['cómo caratulo un trámite', 'cómo genero el número de expediente'],
    preguntasFrecuentes: [
      '¿Qué pasa cuando caratulo un trámite?',
      '¿Puedo deshacer una caratulación?',
    ],
    intenciones: ['accion'],
    respuestaRapida: richTextFromPlainText(
      'Con el trámite asignado a tu usuario, presioná el botón "Caratular" en el detalle del trámite, elegí el código de caratulación y confirmá los datos.',
    ),
    rutaResumida: 'Trámite asignado → botón "Caratular"',
    advertenciaCritica: 'La carátula, una vez generada, no puede eliminarse.',
    requisitos: [
      'El área debe contar con la función de área "Es mesa caratulante".',
      'El área debe ser la encargada de la caratulación para el tipo de proceso administrativo del trámite.',
      'El usuario debe contar con la función de usuario de caratular.',
    ],
    pasos: [
      {
        titulo: 'Abrí el formulario de Caratulación',
        instruccion:
          'Con el trámite asignado a tu usuario, presioná el botón "Caratular" en el detalle del trámite.',
      },
      {
        titulo: 'Elegí el código de caratulación',
        instruccion:
          'Seleccioná el Código correspondiente entre los códigos de caratulación cargados para el área iniciadora del trámite.',
      },
      {
        titulo: 'Revisá el número recomendado',
        instruccion:
          'El sistema sugiere el Número siguiente al último ingresado manualmente para ese código. El Pivot se recalcula automáticamente a partir del Número, y el Año aparece precargado con el año en curso. Si ingresás un número menor al sugerido, el sistema lo permite pero muestra un aviso.',
      },
      {
        titulo: 'Generá la carátula',
        instruccion:
          'Presioná "Generar". Confirmá los datos en el diálogo "¡Importante!" (Número de trámite, Tipo de trámite, Asunto, Iniciador y Fecha de iniciación) y presioná "Continuar".',
        advertencia: 'Esta acción es irreversible: la carátula, una vez generada, no puede eliminarse.',
      },
    ],
    resultadoEsperado:
      'El sistema confirma "Carátula anexada correctamente", el trámite pasa a tener un Número de expediente asignado, su Estado cambia a "Solicitud en tramitación", y se abre automáticamente el circuito de firma del documento de Carátula.',
    comprobaciones: [
      'El botón "Caratular" fue reemplazado por "Migrar proceso administrativo".',
      'El diagrama de circuito resalta la actividad "Caratulación" y muestra el siguiente paso.',
    ],
    erroresFrecuentes: [
      {
        sintoma: 'No aparece el botón "Caratular".',
        solucion:
          'Verificá que el área tenga la función "Es mesa caratulante", que sea el área caratuladora del tipo de proceso, y que tu usuario cuente con la función de usuario de caratular.',
      },
    ],
    explicacion: richTextFromPlainText(
      'La caratulación genera un PDF de carátula para el trámite, junto con la asignación del número de expediente. Mientras un trámite no cuenta con número, se lo denomina solicitud; a partir de la caratulación, se lo denomina expediente.',
    ),
    condiciones: ['El trámite no debe estar caratulado todavía.'],
    permisos: ['Función de área: Es mesa caratulante.', 'Función de usuario: caratular.'],
    estados: [
      'Antes: Solicitud en tramitación / Solicitud en posesión del solicitante.',
      'Después: Solicitud en tramitación (con número de expediente asignado).',
    ],
    excepciones: [
      'Se puede ingresar un número menor al sugerido; el sistema lo permite mostrando un aviso, por la convivencia entre expedientes digitales y en papel.',
      '[VALIDAR CONTRA MANUAL] El campo del formulario se llama "Pivot", pero en el PDF de carátula generado la misma columna figura como "Tipo" — pendiente confirmar si es el mismo dato (Manual Operativo, nota de verificación en "Caratulación").',
    ],
    consecuencias: [
      'El trámite pasa a tener un Número de expediente asignado.',
      'El sistema reasigna automáticamente el trámite al usuario que caratuló, con motivo "Se inició la caratulación del expediente" y tipo de asignación "Pase específico solicitud (Para caratulación)".',
      'El botón "Caratular" es reemplazado por "Migrar proceso administrativo".',
    ],
    modoSimulacion: 'asistida',
    fuenteManual: 'manual_operativo',
    seccionManual: 'Caratulación',
    requiereRevision: true,
  })

  console.log('\n[5/7] Relaciones')
  await upsertRelacion(payload, {
    origen: contenidoCaratular.id,
    tipo: 'siguiente_accion',
    destino: contenidoCircuito.id,
    etiqueta: 'Firma de carátula',
    orden: 1,
  })
  await upsertRelacion(payload, {
    origen: contenidoCaratular.id,
    tipo: 'relacionado',
    destino: contenidoCircuito.id,
    etiqueta: 'Circuito de documento',
    orden: 2,
  })

  console.log('\n[6/7] Simulación')
  await upsertSimulacion(payload, {
    slug: 'practicar-caratular-un-tramite',
    nombre: 'Practicar: Caratular un trámite',
    descripcion: 'Escenario ficticio para practicar la caratulación de un trámite.',
    objetivo:
      'Caratulá el trámite ficticio, eligiendo el código de caratulación correcto y confirmando los datos antes de generar la carátula.',
    contenidoRelacionado: contenidoCaratular.id,
    pantallaInicial: pantallaDetalleTramite.id,
    modo: 'asistida',
    dificultad: 'intermedio',
    estadoInicial: 'tramite_sin_caratular',
    estados: [
      {
        clave: 'tramite_sin_caratular',
        nombre: 'Trámite sin caratular',
        descripcion: 'Estado inicial: la solicitud todavía no tiene carátula ni número de expediente.',
      },
      { clave: 'formulario_abierto', nombre: 'Formulario de Caratulación abierto' },
      { clave: 'datos_confirmados', nombre: 'Datos confirmados en el diálogo "¡Importante!"' },
      {
        clave: 'caratulado',
        nombre: 'Trámite caratulado',
        descripcion: 'Se generó la carátula: el trámite ahora es un expediente con número asignado.',
        esFinal: true,
      },
    ],
    acciones: [
      {
        clave: 'abrir_formulario',
        etiqueta: 'Presionar "Caratular"',
        desde: 'tramite_sin_caratular',
        hacia: 'formulario_abierto',
        correcta: true,
        feedback: 'Correcto: se abrió el formulario de Caratulación.',
      },
      {
        clave: 'elegir_codigo_y_generar',
        etiqueta: 'Completar código/número y presionar "Generar"',
        desde: 'formulario_abierto',
        hacia: 'datos_confirmados',
        correcta: true,
        feedback: 'Revisá el número recomendado antes de confirmar.',
      },
      {
        clave: 'confirmar',
        etiqueta: 'Presionar "Continuar" en el diálogo "¡Importante!"',
        desde: 'datos_confirmados',
        hacia: 'caratulado',
        correcta: true,
        feedback: 'Carátula generada correctamente. Esta acción es irreversible en SELEX real.',
      },
      {
        clave: 'cancelar_confirmacion',
        etiqueta: 'Presionar "Cancelar" en el diálogo',
        desde: 'datos_confirmados',
        hacia: 'formulario_abierto',
        correcta: false,
        feedback: 'Cancelaste antes de confirmar — no se generó la carátula. Podés volver a intentarlo.',
        tipoError: 'irrelevante',
      },
    ],
    pistas: [
      { orden: 1, texto: 'La acción está disponible en el detalle del trámite, no dentro de "Más acciones".' },
      { orden: 2, texto: 'El código de caratulación se elige entre los cargados para el área iniciadora.' },
      { orden: 3, texto: 'Antes de confirmar, revisá el bloque "Número Recomendado".' },
    ],
    condicionFinalizacion: 'La práctica finaliza cuando el estado llega a "caratulado".',
  })

  console.log('\n[7/7] Hotspots (sin captura real todavía)')
  await upsertHotspot(payload, {
    pantalla: pantallaDetalleTramite.id,
    etiqueta: 'Caratular',
    descripcion: 'Abre el formulario de Caratulación del trámite.',
    x: 80,
    y: 10,
    tipo: 'accional',
    contenidoRelacionado: contenidoCaratular.id,
    accion: 'navegar_a_contenido',
    orden: 1,
    textoAlternativo: 'Botón "Caratular", ubicado en la parte superior del detalle del trámite.',
  })
  await upsertHotspot(payload, {
    pantalla: pantallaDetalleTramite.id,
    etiqueta: 'Estado del trámite',
    descripcion: 'Indica el estado actual del trámite (por ejemplo, "Solicitud en tramitación" después de caratular).',
    x: 50,
    y: 20,
    tipo: 'estado',
    orden: 2,
    textoAlternativo: 'Badge de estado del trámite, junto al título del detalle.',
  })

  console.log('\n✓ Seed completo.\n')
  process.exit(0)
}

run().catch((err) => {
  console.error('Seed falló:', err)
  process.exit(1)
})
