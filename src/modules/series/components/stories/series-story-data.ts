import type {
  SeriesDetail,
  SeriesSummary,
} from '@/modules/series/types/series.types'

export const seriesSummary: SeriesSummary = {
  id: 139,
  name: 'Girls',
  genres: ['Drama', 'Romance'],
  rating: 6.4,
  image: {
    medium:
      'https://static.tvmaze.com/uploads/images/medium_portrait/31/78286.jpg',
    original:
      'https://static.tvmaze.com/uploads/images/original_untouched/31/78286.jpg',
  },
  summary:
    'A comic look at the assorted humiliations and rare triumphs of a group of girls.',
}

export const seriesDetail: SeriesDetail = {
  ...seriesSummary,
  type: 'Scripted',
  language: 'English',
  status: 'Running',
  runtime: 30,
  averageRuntime: 30,
  premiered: '2012-04-15',
  officialSite: 'https://www.hbo.com/girls',
  network: 'HBO',
  schedule: '22:00 (Sunday)',
}

export const seriesWithoutImage: SeriesSummary = {
  ...seriesSummary,
  id: 41734,
  name: 'GIRLS',
  image: undefined,
  rating: undefined,
}
