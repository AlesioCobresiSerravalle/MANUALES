// Tipos "vista pública" del modelo de conocimiento (ver
// apps/cms/src/collections/). Deliberadamente más chicos que los tipos
// generados por Payload: acá solo va lo que el frontend público
// efectivamente renderiza.

export interface LexicalTextNode {
  type: 'text'
  text: string
  format?: number
  [key: string]: unknown
}

export interface LexicalElementNode {
  type: string
  children?: LexicalNode[]
  [key: string]: unknown
}

export type LexicalNode = LexicalTextNode | LexicalElementNode

export interface LexicalRichTextValue {
  root: LexicalElementNode
}

export interface SeccionPublic {
  id: number
  nombre: string
  slug: string
  descripcion?: string | null
  ambito: 'operativo' | 'administrativo'
  orden?: number | null
  icono?: string | null
}

export interface PantallaPublic {
  id: number
  nombre: string
  slug: string
  descripcion?: string | null
}

export interface PasoProcedimiento {
  id?: string
  titulo: string
  instruccion: string
  captura?: { url?: string; alt?: string } | number | null
  advertencia?: string | null
}

export interface ErrorFrecuente {
  id?: string
  sintoma: string
  solucion: string
}

export type TipoRelacion =
  | 'pertenece_a'
  | 'requiere'
  | 'relacionado'
  | 'alternativa'
  | 'concepto_asociado'
  | 'problema_relacionado'
  | 'siguiente_accion'

export interface RelacionPublic {
  id: number
  tipo: TipoRelacion
  etiqueta?: string | null
  orden?: number | null
  estado: 'activa' | 'inactiva'
  origen: number | ContenidoSummary
  destino: number | ContenidoSummary
}

// Forma resumida de Contenido cuando aparece poblado dentro de una
// relación u otro documento (depth bajo) — no repite los ~40 campos.
export interface ContenidoSummary {
  id: number
  titulo: string
  tituloCorto?: string | null
  slug: string
  descripcion?: string | null
  tipoContenido: string
}

export interface ContenidoPublic extends ContenidoSummary {
  seccion: number | SeccionPublic
  pantalla?: number | PantallaPublic | null
  rolAplicable?: string[] | null
  categoria?: string | null
  criticidad?: 'baja' | 'media' | 'alta' | null
  nivelDificultad?: 'basico' | 'intermedio' | 'avanzado' | null

  palabrasClave?: string[] | null
  sinonimos?: string[] | null
  expresionesNaturales?: string[] | null
  preguntasFrecuentes?: string[] | null

  respuestaRapida?: LexicalRichTextValue | null
  rutaResumida?: string | null
  advertenciaCritica?: string | null

  requisitos?: string[] | null
  pasos?: PasoProcedimiento[] | null
  resultadoEsperado?: string | null
  comprobaciones?: string[] | null
  erroresFrecuentes?: ErrorFrecuente[] | null

  explicacion?: LexicalRichTextValue | null
  condiciones?: string[] | null
  permisos?: string[] | null
  estados?: string[] | null
  excepciones?: string[] | null
  consecuencias?: string[] | null

  fuenteManual?: string | null
  seccionManual?: string | null
  versionSelex?: string | null

  relacionesSalientes?: { docs: RelacionPublic[] } | null
  relacionesEntrantes?: { docs: RelacionPublic[] } | null

  _status: 'draft' | 'published'
}

export interface PayloadListResponse<T> {
  docs: T[]
  totalDocs: number
  hasNextPage: boolean
}
