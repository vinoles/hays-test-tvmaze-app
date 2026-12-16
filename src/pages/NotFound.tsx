import { Link } from 'react-router'

export function NotFound() {
  return (
    <main className="not-found">
      <h1>Página no encontrada</h1>
      <p>La página que buscas no existe o ya no está disponible.</p>
      <Link className="not-found__link" to="/series">
        Volver al inicio
      </Link>
    </main>
  )
}
