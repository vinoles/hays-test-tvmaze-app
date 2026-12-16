import { EmptyState } from '../components/feedback/EmptyState'
import { ErrorState } from '../components/feedback/ErrorState'
import { LoadingState } from '../components/feedback/LoadingState'
import { SeriesGrid } from '../modules/series/components/SeriesGrid'
import { SeriesPagination } from '../modules/series/components/SeriesPagination'
import { SeriesSearch } from '../modules/series/components/SeriesSearch'
import { useSeriesSearch } from '../modules/series'
import { useState } from 'react'

export function SeriesSearchPage() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const { data, isLoading, error, retry } = useSeriesSearch(query)
  const totalPages = Math.max(1, Math.ceil((data?.length ?? 0) / pageSize))
  const currentPage = Math.min(page, totalPages)
  const visibleSeries = data?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  function handleQueryChange(value: string) {
    setQuery(value)
    setPage(1)
  }

  function handlePageSizeChange(value: number) {
    setPageSize(value)
    setPage(1)
  }

  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">Catálogo de series</p>
        <h1>Encuentra tu próxima serie favorita</h1>
        <p>
          Busca por nombre y descubre información sobre tus series favoritas.
        </p>
      </section>
      <SeriesSearch value={query} onChange={handleQueryChange} />
      {isLoading ? <LoadingState label="Buscando series" /> : null}
      {error ? <ErrorState message={error} onRetry={retry} /> : null}
      {!isLoading && !error && !query.trim() ? (
        <EmptyState
          title="Empieza una búsqueda"
          message="Escribe el nombre de una serie para ver resultados."
        />
      ) : null}
      {!isLoading && !error && query.trim() && data?.length === 0 ? (
        <EmptyState
          title="Sin resultados"
          message={`No encontramos series para “${query.trim()}”.`}
        />
      ) : null}
      {!isLoading &&
      !error &&
      query.trim() &&
      visibleSeries &&
      visibleSeries.length > 0 ? (
        <>
          <SeriesPagination
            page={currentPage}
            pageSize={pageSize}
            totalItems={data?.length ?? 0}
            onPageChange={setPage}
            onPageSizeChange={handlePageSizeChange}
            selectId="series-page-size-top"
          />
          <SeriesGrid series={visibleSeries} />
          <div className="series-pagination--bottom">
            <SeriesPagination
              page={currentPage}
              pageSize={pageSize}
              totalItems={data?.length ?? 0}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
              selectId="series-page-size-bottom"
            />
          </div>
        </>
      ) : null}
    </>
  )
}
