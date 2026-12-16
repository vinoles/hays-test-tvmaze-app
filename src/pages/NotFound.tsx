import { Link } from 'react-router'

export function NotFound() {
  return (
    <main>
      <h1>Página no encontrada</h1>
      <Link to="/series">Ir a series</Link>
    </main>
  )
}
