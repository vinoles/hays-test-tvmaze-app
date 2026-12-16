import { Link } from 'react-router'
import { ErrorState } from '../components/feedback/ErrorState'
import { LoadingState } from '../components/feedback/LoadingState'
import { SeriesDetail } from '../modules/series/components/SeriesDetail'
import { useSeriesDetail } from '../modules/series'
import { useParams } from 'react-router'

export function SeriesDetailPage() {
  const { id } = useParams()
  const { data, isLoading, error, retry } = useSeriesDetail(id)

  return (
    <>
      {isLoading ? <LoadingState label="Cargando detalle" /> : null}
      {error ? <ErrorState message={error} onRetry={retry} /> : null}
      {!isLoading && !error && data ? <SeriesDetail series={data} /> : null}
      {!isLoading && !error && !data ? (
        <Link to="/series">Volver a series</Link>
      ) : null}
    </>
  )
}
