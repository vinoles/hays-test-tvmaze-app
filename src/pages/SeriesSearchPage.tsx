import { EmptyState } from '../components/feedback/EmptyState'
import { ErrorState } from '../components/feedback/ErrorState'
import { LoadingState } from '../components/feedback/LoadingState'
import { SeriesGrid } from '../modules/series/components/SeriesGrid'
import { SeriesSearch } from '../modules/series/components/SeriesSearch'
import { useSeriesSearch } from '../modules/series'
import { useState } from 'react'

export function SeriesSearchPage() {
  const [query, setQuery] = useState('')
  const { data, isLoading, error, retry } = useSeriesSearch(query)

  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">Catálogo de series</p>
        <h1>Encuentra tu próxima serie favorita</h1>
        <p>
          Busca por nombre y descubre información sobre tus series favoritas.
        </p>
      </section>
      <SeriesSearch
        value={query}
        onChange={setQuery}
        onSubmit={() => setQuery(query.trim())}
      />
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
      {!isLoading && !error && data && data.length > 0 ? (
        <SeriesGrid series={data} />
      ) : null}
    </>
  )
}
