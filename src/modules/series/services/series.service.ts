import type { SeriesDetail, SeriesSummary } from '../types/series.types'

const series: SeriesDetail[] = [
  {
    id: 1,
    name: 'Breaking Bad',
    type: 'Scripted',
    language: 'English',
    status: 'Ended',
    genres: ['Drama', 'Crime', 'Thriller'],
    rating: 9.2,
    runtime: 60,
    averageRuntime: 47,
    premiered: '2008-01-20',
    ended: '2013-09-29',
    network: 'AMC',
    schedule: 'Domingos, 21:00',
    image: {
      medium:
        'https://static.tvmaze.com/uploads/images/medium_portrait/0/2400.jpg',
      original:
        'https://static.tvmaze.com/uploads/images/original_untouched/0/2400.jpg',
    },
    summary:
      '<p>Un profesor de química comienza una nueva vida en el mundo del crimen.</p>',
  },
  {
    id: 2,
    name: 'The Office',
    type: 'Scripted',
    language: 'English',
    status: 'Ended',
    genres: ['Comedy'],
    rating: 8.5,
    runtime: 30,
    averageRuntime: 22,
    premiered: '2005-03-24',
    ended: '2013-05-16',
    network: 'NBC',
    schedule: 'Jueves, 21:00',
    image: {
      medium:
        'https://static.tvmaze.com/uploads/images/medium_portrait/481/1203615.jpg',
      original:
        'https://static.tvmaze.com/uploads/images/original_untouched/481/1203615.jpg',
    },
    summary:
      '<p>Una comedia sobre la vida cotidiana de los empleados de una oficina.</p>',
  },
  {
    id: 3,
    name: 'Girls',
    type: 'Scripted',
    language: 'English',
    status: 'Ended',
    genres: ['Drama', 'Comedy'],
    rating: 6.7,
    runtime: 30,
    averageRuntime: 30,
    premiered: '2012-04-15',
    ended: '2017-04-16',
    network: 'HBO',
    schedule: 'Domingos, 22:00',
    image: {
      medium:
        'https://static.tvmaze.com/uploads/images/medium_portrait/31/78286.jpg',
    },
    summary: '<p>Cuatro amigas intentan encontrar su lugar en Nueva York.</p>',
  },
]

const requestDelay = 450

function wait(delay: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, delay)
  })
}

export async function searchSeries(query: string): Promise<SeriesSummary[]> {
  await wait(requestDelay)

  if (query.toLowerCase() === 'error') {
    throw new Error('No se pudo completar la búsqueda.')
  }

  const normalizedQuery = query.trim().toLowerCase()

  return series
    .filter((item) => item.name.toLowerCase().includes(normalizedQuery))
    .map(({ id, name, image, genres, rating, summary }) => ({
      id,
      name,
      image,
      genres,
      rating,
      summary,
    }))
}

export async function getSeriesDetail(id: string): Promise<SeriesDetail> {
  await wait(requestDelay)

  const detail = series.find((item) => item.id === Number(id))

  if (!detail) {
    throw new Error('No encontramos la serie solicitada.')
  }

  return detail
}
