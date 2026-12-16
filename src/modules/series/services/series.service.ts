import rawSearchFixture from './fixtures/tvmaze-search-girls.json'
import {
  apiSearchResponseSchema,
  tvMazeSearchResponseSchema,
  type ApiSeries,
  type TvMazeSearchResult,
} from './series.schemas'
import { env } from '@/config/env'
import { getJson } from '@/lib/http'
import type {
  SeriesDetail,
  SeriesSummary,
} from '@/modules/series/types/series.types'

const searchFixture = tvMazeSearchResponseSchema.parse(rawSearchFixture)
const requestDelay = 450

function wait(delay: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, delay)
  })
}

function mapShow(show: TvMazeSearchResult['show']): SeriesDetail {
  return {
    id: show.id,
    name: show.name,
    type: show.type,
    language: show.language ?? undefined,
    status: show.status ?? undefined,
    genres: show.genres,
    rating: show.rating.average ?? undefined,
    runtime: show.runtime ?? undefined,
    averageRuntime: show.averageRuntime ?? undefined,
    premiered: show.premiered ?? undefined,
    ended: show.ended ?? undefined,
    officialSite: show.officialSite ?? undefined,
    network: show.network?.name ?? show.webChannel?.name,
    schedule: show.schedule.time
      ? `${show.schedule.time} (${show.schedule.days.join(', ')})`
      : undefined,
    image: show.image ?? undefined,
    summary: show.summary ?? undefined,
  }
}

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

  return parsed.data.data.map(mapApiSeries)
}

export async function getSeriesDetail(id: string): Promise<SeriesDetail> {
  await wait(requestDelay)

  const result = searchFixture.find(({ show }) => show.id === Number(id))

  if (!result) {
    throw new Error('No encontramos la serie solicitada.')
  }

  return mapShow(result.show)
}
