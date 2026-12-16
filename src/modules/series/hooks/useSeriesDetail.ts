import { useEffect, useState } from 'react'
import { getSeriesDetail } from '@/modules/series/services/series.service'
import type {
  SeriesDetail,
  SeriesRequestState,
} from '@/modules/series/types/series.types'

export function useSeriesDetail(id: string | undefined) {
  const [state, setState] = useState<SeriesRequestState<SeriesDetail>>({
    data: null,
    isLoading: Boolean(id),
    error: null,
  })
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (!id) {
      return
    }

    let ignore = false
    queueMicrotask(() => {
      if (!ignore) {
        setState({ data: null, isLoading: true, error: null })
      }
    })

    getSeriesDetail(id)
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
                : 'No se pudo cargar la serie.',
          })
        }
      })

    return () => {
      ignore = true
    }
  }, [id, retryCount])

  return {
    ...(id
      ? state
      : {
          data: null,
          isLoading: false,
          error: 'No encontramos la serie solicitada.',
        }),
    retry: () => setRetryCount((count) => count + 1),
  }
}
