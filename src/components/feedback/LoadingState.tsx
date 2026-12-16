import { Spinner } from '@/components/ui/Spinner'

export function LoadingState({
  label = 'Cargando contenido',
}: {
  label?: string
}) {
  return (
    <div className="feedback-state" role="status">
      <Spinner label={label} />
      <p>{label}</p>
    </div>
  )
}
