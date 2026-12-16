import { Link, Outlet } from 'react-router'

export function MainLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/series">
          TVMaze
        </Link>
        <nav aria-label="Navegación principal">
          <Link to="/series">Series</Link>
        </nav>
      </header>
      <main className="site-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <Link to="/series">Explora tus próximas series favoritas</Link>
      </footer>
    </div>
  )
}
