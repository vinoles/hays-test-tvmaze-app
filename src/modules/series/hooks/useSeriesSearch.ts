import { useEffect, useState } from 'react'
import { useDebounce } from '@/hooks/useDebounce'
import { searchSeries } from '@/modules/series/services/series.service'
import type {
  SeriesRequestState,
  SeriesSummary,
} from '@/modules/series/types/series.types'

export function useSeriesSearch(query: string): SeriesRequestState<
  SeriesSummary[]
> & {
  retry: () => void
} {
  const debouncedQuery = useDebounce(query.trim())
  const [state, setState] = useState<SeriesRequestState<SeriesSummary[]>>({
    data: null,
    isLoading: false,
    error: null,
  })
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (!debouncedQuery) {
      return
    }

    let ignore = false
    queueMicrotask(() => {
      if (!ignore) {
        setState({ data: null, isLoading: true, error: null })
      }
    })

    searchSeries(debouncedQuery)
      .then((data) => {
        if (!ignore) {
          setState({ data, isLoading: false, error: null })
        }
      })
      .catch((error: unknown) => {
        if (!ignore) {
          setState({
            data: null,
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : 'No se pudo buscar series.',
          })
        }
      })

    return () => {
      ignore = true
    }
  }, [debouncedQuery, retryCount])

  return {
    ...(debouncedQuery ? state : { data: [], isLoading: false, error: null }),
    retry: () => setRetryCount((count) => count + 1),
  }
}
