export interface TutorialStepProps {
  index: number
  titulo: string
  instruccion: string
  advertencia?: string | null
  capturaUrl?: string | null
  capturaAlt?: string | null
}

export function TutorialStep({ index, titulo, instruccion, advertencia, capturaUrl, capturaAlt }: TutorialStepProps) {
  return (
    <li className="flex gap-4 border-b border-slate-100 py-4 last:border-b-0">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-medium text-white"
      >
        {index}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-slate-900">{titulo}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{instruccion}</p>
        {capturaUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- packages/ui no depende de next/image
          <img
            src={capturaUrl}
            alt={capturaAlt ?? ''}
            className="mt-3 max-w-full rounded-md border border-slate-200"
          />
        )}
        {advertencia && (
          <p className="mt-2 flex items-start gap-1.5 text-sm text-amber-800">
            <span aria-hidden="true">⚠️</span>
            <span>{advertencia}</span>
          </p>
        )}
      </div>
    </li>
  )
}
