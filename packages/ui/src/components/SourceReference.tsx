export interface SourceReferenceProps {
  manual?: string | null
  seccionManual?: string | null
  versionSelex?: string | null
}

const MANUAL_LABELS: Record<string, string> = {
  manual_administrativo: 'Manual Administrativo',
  manual_operativo: 'Manual Operativo',
  estructura_v2: 'Estructura del Centro de Ayuda',
  elaboracion_propia: 'Elaboración propia (a validar)',
}

export function SourceReference({ manual, seccionManual, versionSelex }: SourceReferenceProps) {
  if (!manual && !seccionManual && !versionSelex) return null
  const manualLabel = manual ? (MANUAL_LABELS[manual] ?? manual) : null

  return (
    <p className="text-xs text-slate-400">
      Fuente:{' '}
      {[manualLabel, seccionManual ? `sección "${seccionManual}"` : null, versionSelex ? `SELEX ${versionSelex}` : null]
        .filter(Boolean)
        .join(' — ')}
    </p>
  )
}
