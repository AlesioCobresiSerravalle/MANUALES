import type { ReactNode } from 'react'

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

const FORMAT_BOLD = 1
const FORMAT_ITALIC = 2
const FORMAT_UNDERLINE = 8

function renderTextNode(node: LexicalTextNode, key: number): ReactNode {
  let content: ReactNode = node.text
  const format = node.format ?? 0
  if (format & FORMAT_BOLD) content = <strong>{content}</strong>
  if (format & FORMAT_ITALIC) content = <em>{content}</em>
  if (format & FORMAT_UNDERLINE) content = <u>{content}</u>
  return <span key={key}>{content}</span>
}

function renderChildren(nodes: LexicalNode[] | undefined): ReactNode {
  if (!nodes) return null
  return nodes.map((node, index) => {
    if (node.type === 'text') return renderTextNode(node as LexicalTextNode, index)
    if (node.type === 'linebreak') return <br key={index} />

    const children = renderChildren((node as LexicalElementNode).children)
    switch (node.type) {
      case 'paragraph':
        return (
          <p key={index} className="leading-relaxed">
            {children}
          </p>
        )
      case 'heading':
        return (
          <p key={index} className="font-semibold leading-relaxed">
            {children}
          </p>
        )
      case 'list':
        return (
          <ul key={index} className="list-disc space-y-1 pl-5">
            {children}
          </ul>
        )
      case 'listitem':
        return <li key={index}>{children}</li>
      default:
        // Nodo Lexical no contemplado por este renderer mínimo (no traemos
        // el paquete completo de edición solo para renderizar texto plano
        // en el frontend público): se renderizan los hijos igual, sin
        // envoltorio, para no perder el contenido.
        return <span key={index}>{children}</span>
    }
  })
}

export function RichText({ value, className }: { value?: LexicalRichTextValue | null; className?: string }) {
  if (!value?.root?.children?.length) return null
  return <div className={className}>{renderChildren(value.root.children)}</div>
}
