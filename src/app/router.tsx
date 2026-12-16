import { Route, Routes } from 'react-router'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SeriesDetailPage } from '../pages/SeriesDetailPage'
import { SeriesSearchPage } from '../pages/SeriesSearchPage'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<SeriesSearchPage />} />
      <Route path="/series" element={<SeriesSearchPage />} />
      <Route path="/series/:id" element={<SeriesDetailPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
