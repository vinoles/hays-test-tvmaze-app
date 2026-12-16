import {
  apiDetailResponseSchema,
  apiSearchResponseSchema,
  type ApiSeries,
} from './series.schemas'
import { env } from '@/config/env'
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

function getRecordName(record: Record<string, unknown> | null) {
  return typeof record?.name === 'string' ? record.name : undefined
}

function mapApiSeriesDetail(series: ApiSeries): SeriesDetail {
  return {
    ...mapApiSeries(series),
    type: series.type ?? 'Serie',
    language: series.language ?? undefined,
    status: series.status ?? undefined,
    runtime: series.runtime ?? undefined,
    averageRuntime: series.average_runtime ?? undefined,
    premiered: series.premiered ?? undefined,
    ended: series.ended ?? undefined,
    officialSite: series.official_site ?? undefined,
    network: getRecordName(series.network),
    webChannel: getRecordName(series.web_channel),
    schedule: series.schedule?.time
      ? `${series.schedule.time}${
          series.schedule.days?.length
            ? ` (${series.schedule.days.join(', ')})`
            : ''
        }`
      : undefined,
  }
}

async function fetchApiResponse(path: string, fallbackMessage: string) {
  const response = await fetch(`${env.apiUrl}${path}`)
  const payload: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    if (
      typeof payload === 'object' &&
      payload !== null &&
      'message' in payload &&
      typeof payload.message === 'string'
    ) {
      throw new Error(payload.message)
    }

    throw new Error(fallbackMessage)
  }

  return payload
}

export async function searchSeries(query: string): Promise<SeriesSummary[]> {
  const normalizedQuery = query.trim()
  const payload = await fetchApiResponse(
    `/series?search=${encodeURIComponent(normalizedQuery)}`,
    'No se pudo completar la búsqueda.',
  )
  const parsed = apiSearchResponseSchema.safeParse(payload)

  if (!parsed.success) {
    throw new Error('El servidor devolvió una respuesta inválida.')
  }

  return parsed.data.data.map(mapApiSeries)
}

export async function getSeriesDetail(id: string): Promise<SeriesDetail> {
  const payload = await fetchApiResponse(
    `/series/${encodeURIComponent(id)}`,
    'No se pudo cargar la serie.',
  )
  const parsed = apiDetailResponseSchema.safeParse(payload)

  if (!parsed.success) {
    throw new Error('El servidor devolvió una respuesta inválida.')
  }

  return mapApiSeriesDetail(parsed.data.data)
}
