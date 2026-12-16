import { Route, Routes } from 'react-router'
import { MainLayout } from '@/components/layouts/MainLayout'
import { NotFound } from '@/pages/NotFound'
import { SeriesDetailPage } from '@/pages/series/detail'
import { SeriesIndexPage } from '@/pages/series'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<SeriesIndexPage />} />
        <Route path="/series" element={<SeriesIndexPage />} />
        <Route path="/series/:id" element={<SeriesDetailPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
