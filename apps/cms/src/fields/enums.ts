/**
 * Enums compartidos del modelo de conocimiento (Estructura_SELEX_v2.md).
 * Centralizados acá para que ninguna colección redefina el mismo concepto
 * con opciones distintas. Cada lista referencia la sección de la Estructura
 * v2 (o del manual correspondiente) de la que sale.
 */
import type { Option } from 'payload'

// Sección 6 — ocho tipos editoriales.
export const CONTENT_TYPES: Option[] = [
  { label: 'Respuesta rápida', value: 'respuesta_rapida' },
  { label: 'Tutorial', value: 'tutorial' },
  { label: 'Operación frecuente', value: 'operacion_frecuente' },
  { label: 'Problema frecuente / diagnóstico', value: 'problema_frecuente' },
  { label: 'Explorador de pantalla', value: 'explorador_pantalla' },
  { label: 'Simulación', value: 'simulacion' },
  { label: 'Artículo conceptual', value: 'articulo_conceptual' },
  { label: 'Referencia', value: 'referencia' },
]

// Roles reales de SELEX (Manual Administrativo — Roles operativos y
// administrativos). No usar una etiqueta genérica: sección 15 de la
// Estructura v2 pide explícitamente el catálogo real.
export const SELEX_ROLES: Option[] = [
  { label: 'Gestor de expedientes', value: 'gestor_expedientes' },
  { label: 'Autoridad de área', value: 'autoridad_area' },
  { label: 'Asesor', value: 'asesor' },
  { label: 'Gestor de usuarios', value: 'gestor_usuarios' },
  { label: 'Gestor de áreas', value: 'gestor_areas' },
  { label: 'Gestor de procesos administrativos', value: 'gestor_procesos_administrativos' },
]

// Ámbito de una Sección: los tres módulos administrativos vs. el resto
// (operativos). Contenido no repite este campo — lo hereda de su Sección.
export const AMBITO_OPTIONS: Option[] = [
  { label: 'Operativo', value: 'operativo' },
  { label: 'Administrativo', value: 'administrativo' },
]

// Sección 13 — tipos de relación entre contenidos, más los ejemplos del
// punto 9 del pedido ("requiere", "siguiente acción").
export const RELATION_TYPES: Option[] = [
  { label: 'Pertenece a (sección)', value: 'pertenece_a' },
  { label: 'Requiere (prerrequisito)', value: 'requiere' },
  { label: 'Relacionado con', value: 'relacionado' },
  { label: 'Alternativa', value: 'alternativa' },
  { label: 'Concepto asociado', value: 'concepto_asociado' },
  { label: 'Problema relacionado', value: 'problema_relacionado' },
  { label: 'Siguiente acción', value: 'siguiente_accion' },
]

// Sección 9.15 — un único simulador con niveles de asistencia.
export const SIMULATION_MODES: Option[] = [
  { label: 'Guiada', value: 'guiada' },
  { label: 'Asistida', value: 'asistida' },
  { label: 'Práctica libre', value: 'practica_libre' },
]

// Sección 8 — tipos de hotspot.
export const HOTSPOT_TYPES: Option[] = [
  { label: 'Informativo', value: 'informativo' },
  { label: 'Accional', value: 'accional' },
  { label: 'Estado', value: 'estado' },
  { label: 'Relacional', value: 'relacional' },
]

// Sección 5.1 — tipos de consulta / intención de búsqueda.
export const INTENT_TYPES: Option[] = [
  { label: 'Acción', value: 'accion' },
  { label: 'Pregunta', value: 'pregunta' },
  { label: 'Ubicación', value: 'ubicacion' },
  { label: 'Estado', value: 'estado' },
  { label: 'Problema', value: 'problema' },
  { label: 'Concepto', value: 'concepto' },
  { label: 'Identificación', value: 'identificacion' },
]

// Sección 15 (Trazabilidad) — de qué documento fuente sale el contenido.
export const FUENTE_MANUAL_OPTIONS: Option[] = [
  { label: 'Manual Administrativo', value: 'manual_administrativo' },
  { label: 'Manual Operativo', value: 'manual_operativo' },
  { label: 'Estructura_SELEX_v2', value: 'estructura_v2' },
  { label: 'Elaboración propia (a validar)', value: 'elaboracion_propia' },
]

export const NIVEL_DIFICULTAD_OPTIONS: Option[] = [
  { label: 'Básico', value: 'basico' },
  { label: 'Intermedio', value: 'intermedio' },
  { label: 'Avanzado', value: 'avanzado' },
]

export const CRITICIDAD_OPTIONS: Option[] = [
  { label: 'Baja', value: 'baja' },
  { label: 'Media', value: 'media' },
  { label: 'Alta', value: 'alta' },
]

export const ESTADO_VIGENCIA_OPTIONS: Option[] = [
  { label: 'Vigente', value: 'vigente' },
  { label: 'Desactualizada', value: 'desactualizada' },
]

export const ESTADO_ACTIVO_OPTIONS: Option[] = [
  { label: 'Activa', value: 'activa' },
  { label: 'Inactiva', value: 'inactiva' },
]

// Sección 9.7 — gravedad de un error dentro de una simulación.
export const TIPO_ERROR_OPTIONS: Option[] = [
  { label: 'Irrelevante (sin efecto)', value: 'irrelevante' },
  { label: 'Pedagógicamente importante', value: 'pedagogico' },
  { label: 'Con consecuencia real en SELEX', value: 'consecuencia_real' },
]
