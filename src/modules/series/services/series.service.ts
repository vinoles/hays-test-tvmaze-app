import {
  apiDetailResponseSchema,
  apiSearchResponseSchema,
  type ApiSeries,
} from './series.schemas'
import { env } from '@/config/env'
import { getJson } from '@/lib/apiClient'
import type {
  SeriesDetail,
  SeriesSummary,
} from '@/modules/series/types/series.types'

function mapApiSeries(series: ApiSeries): SeriesSummary {
  return {
    id: series.id,
    name: series.name,
    genres: series.genres,
    rating: series.rating ?? undefined,
    summary: series.summary ?? undefined,
    image: series.image
      ? {
          medium: series.image.medium ?? undefined,
          original: series.image.original ?? undefined,
        }
      : undefined,
  }
}

export async function searchSeries(query: string): Promise<SeriesSummary[]> {
  const normalizedQuery = query.trim()
  const payload = await getJson<unknown>(
    `${env.apiUrl}/series?search=${encodeURIComponent(normalizedQuery)}`,
  )
  const parsed = apiSearchResponseSchema.safeParse(payload)

  if (!parsed.success) {
    throw new Error('El servidor devolvió una respuesta inválida.')
  }

  return parsed.data.map(mapApiSeries)
}

export async function getSeriesDetail(id: string): Promise<SeriesDetail> {
  const payload = await getJson<unknown>(
    `${env.apiUrl}/series/${encodeURIComponent(id)}`,
  )
  const parsed = apiDetailResponseSchema.safeParse(payload)

  if (!parsed.success) {
    throw new Error('El servidor devolvió una respuesta inválida.')
  }

  return parsed.data
}
