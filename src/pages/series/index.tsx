import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { LoadingState } from '@/components/feedback/LoadingState'
import { useSeriesSearch } from '@/modules/series'
import { SeriesGrid } from '@/modules/series/components/SeriesGrid'
import { SeriesPagination } from '@/modules/series/components/SeriesPagination'
import { SeriesSearch } from '@/modules/series/components/SeriesSearch'
import { useSearchParams } from 'react-router'
import { useState } from 'react'

export function SeriesIndexPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const query = searchParams.get('search') ?? ''
  const { data, isLoading, error, retry } = useSeriesSearch(query)
  const isQueryTooShort = query.trim().length === 1
  const totalPages = Math.max(1, Math.ceil((data?.length ?? 0) / pageSize))
  const currentPage = Math.min(page, totalPages)
  const visibleSeries = data?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  function handleQueryChange(value: string) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams)

      if (value.trim()) {
        nextParams.set('search', value)
      } else {
        nextParams.delete('search')
      }

      return nextParams
    })
    setPage(1)
  }

  function handlePageSizeChange(value: number) {
    setPageSize(value)
    setPage(1)
  }

  return (
    <>
      <SeriesSearch value={query} onChange={handleQueryChange} />
      {isLoading ? <LoadingState label="Buscando series" /> : null}
      {error ? <ErrorState message={error} onRetry={retry} /> : null}
      {!isLoading && !error && !query.trim() ? (
        <EmptyState
          className="search-welcome"
          title="Encuentra tu próxima serie favorita"
          message="Busca por nombre y descubre información sobre tus series favoritas."
        />
      ) : null}
      {!isLoading && !error && isQueryTooShort ? (
        <EmptyState
          title="Búsqueda demasiado corta"
          message="Escribe al menos 2 caracteres para buscar una serie."
        />
      ) : null}
      {!isLoading &&
      !error &&
      query.trim() &&
      !isQueryTooShort &&
      data?.length === 0 ? (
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
