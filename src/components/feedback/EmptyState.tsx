type EmptyStateProps = {
  title: string
  message: string
  className?: string
}

export function EmptyState({
  title,
  message,
  className = '',
}: EmptyStateProps) {
  return (
    <div className={`feedback-state ${className}`.trim()}>
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  )
}
