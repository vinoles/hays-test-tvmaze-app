export type SeriesImage = {
  medium?: string
  original?: string
}

export type SeriesSummary = {
  id: number
  name: string
  image?: SeriesImage
  genres: string[]
  rating?: number
  summary?: string
}

export type SeriesDetail = SeriesSummary & {
  type: string
  language?: string
  status?: string
  runtime?: number
  averageRuntime?: number
  premiered?: string
  ended?: string
  officialSite?: string
  network?: string
  webChannel?: string
  schedule?: string
}

export type SeriesRequestState<T> = {
  data: T | null
  isLoading: boolean
  error: string | null
}
