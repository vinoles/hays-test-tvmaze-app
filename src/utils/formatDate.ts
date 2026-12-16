export function formatDate(value?: string) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('es-ES', {
    dateStyle: 'long',
  }).format(new Date(`${value}T00:00:00`))
}
