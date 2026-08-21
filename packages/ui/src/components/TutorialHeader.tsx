export interface TutorialHeaderProps {
  titulo: string
  seccion?: string | null
  dificultad?: string | null
  estadoProgreso?: string | null
}

const DIFICULTAD_LABELS: Record<string, string> = {
  basico: 'Básico',
  intermedio: 'Intermedio',
  avanzado: 'Avanzado',
}

export function TutorialHeader({ titulo, seccion, dificultad, estadoProgreso }: TutorialHeaderProps) {
  const meta = [seccion, dificultad ? (DIFICULTAD_LABELS[dificultad] ?? dificultad) : null, estadoProgreso].filter(
    Boolean,
  )

  return (
    <header>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{titulo}</h1>
      {meta.length > 0 && (
        <p className="mt-1 text-sm text-slate-500">{meta.join(' · ')}</p>
      )}
    </header>
  )
}
