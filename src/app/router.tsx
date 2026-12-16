import { Route, Routes } from 'react-router'
import { MainLayout } from '../components/layouts/MainLayout'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SeriesDetailPage } from '../pages/SeriesDetailPage'
import { SeriesSearchPage } from '../pages/SeriesSearchPage'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<SeriesSearchPage />} />
        <Route path="/series" element={<SeriesSearchPage />} />
        <Route path="/series/:id" element={<SeriesDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
