import { useQuery } from '@tanstack/react-query'
import { useDebounce } from '@/hooks/useDebounce'
import { searchSeries } from '@/modules/series/services/series.service'
import type { SeriesSummary } from '@/modules/series/types/series.types'

export function useSeriesSearch(query: string): {
  data: SeriesSummary[] | null
  isLoading: boolean
  error: string | null
  retry: () => void
} {
  const debouncedQuery = useDebounce(query.trim())
  const queryResult = useQuery({
    queryKey: ['series', 'search', debouncedQuery],
    queryFn: () => searchSeries(debouncedQuery),
    enabled: debouncedQuery.length >= 2,
  })

  return {
    data: debouncedQuery.length >= 2 ? (queryResult.data ?? null) : [],
    isLoading: debouncedQuery.length >= 2 ? queryResult.isLoading : false,
    error:
      queryResult.error instanceof Error ? queryResult.error.message : null,
    retry: () => void queryResult.refetch(),
  }
}
