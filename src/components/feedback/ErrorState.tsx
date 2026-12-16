import { Button } from '@/components/ui/Button'

type ErrorStateProps = {
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  message = 'No se pudo cargar el contenido.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="feedback-state feedback-state--error" role="alert">
      <h2>Algo salió mal</h2>
      <p>{message}</p>
      {onRetry ? <Button onClick={onRetry}>Reintentar</Button> : null}
    </div>
  )
}
