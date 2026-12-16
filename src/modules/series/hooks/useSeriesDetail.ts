import { useQuery } from '@tanstack/react-query'
import { getSeriesDetail } from '@/modules/series/services/series.service'

export function useSeriesDetail(id: string | undefined) {
  const queryResult = useQuery({
    queryKey: ['series', 'detail', id],
    queryFn: () => getSeriesDetail(id!),
    enabled: Boolean(id),
  })

  return {
    data: id ? (queryResult.data ?? null) : null,
    isLoading: id ? queryResult.isLoading : false,
    error: id
      ? queryResult.error instanceof Error
        ? queryResult.error.message
        : null
      : 'No encontramos la serie solicitada.',
    retry: () => void queryResult.refetch(),
  }
}
