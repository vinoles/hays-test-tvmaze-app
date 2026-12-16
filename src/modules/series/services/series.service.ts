import rawSearchFixture from './fixtures/tvmaze-search-girls.json'
import type {
  SeriesDetail,
  SeriesSummary,
} from '@/modules/series/types/series.types'

type TvMazeShow = {
  id: number
  name: string
  type: string
  language: string | null
  genres: string[]
  status: string | null
  runtime: number | null
  averageRuntime: number | null
  premiered: string | null
  ended: string | null
  officialSite: string | null
  schedule: {
    time: string
    days: string[]
  }
  rating: {
    average: number | null
  }
  network: {
    name: string
  } | null
  webChannel: {
    name: string
  } | null
  image: {
    medium: string
    original: string
  } | null
  summary: string | null
}

type TvMazeSearchResult = {
  score: number
  show: TvMazeShow
}

const searchFixture = rawSearchFixture as TvMazeSearchResult[]
const requestDelay = 450

function wait(delay: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, delay)
  })
}

function mapShow(show: TvMazeShow): SeriesDetail {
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

export async function searchSeries(query: string): Promise<SeriesSummary[]> {
  await wait(requestDelay)

  if (query.toLowerCase() === 'error') {
    throw new Error('No se pudo completar la búsqueda.')
  }

  const normalizedQuery = query.trim().toLowerCase()

  return searchFixture
    .filter(({ show }) => show.name.toLowerCase().includes(normalizedQuery))
    .map(({ show }) => mapShow(show))
}

export async function getSeriesDetail(id: string): Promise<SeriesDetail> {
  await wait(requestDelay)

  const result = searchFixture.find(({ show }) => show.id === Number(id))

  if (!result) {
    throw new Error('No encontramos la serie solicitada.')
  }

  return mapShow(result.show)
}
