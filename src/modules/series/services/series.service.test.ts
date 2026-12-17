import { afterEach, expect, test, vi } from 'vitest'
import { env } from '@/config/env'
import { getSeriesDetail, searchSeries } from './series.service'

const seriesPayload = {
  id: 139,
  name: 'Girls',
  type: 'Scripted',
  language: 'English',
  genres: ['Drama', 'Romance'],
  status: 'Ended',
  runtime: 30,
  average_runtime: 30,
  premiered: '2012-04-15',
  ended: '2017-04-16',
  official_site: null,
  image: null,
  summary: '<p>A series summary.</p>',
  rating: 7.4,
  network: { name: 'HBO' },
  web_channel: null,
  externals: { imdb: 'tt1723816', thetvdb: 267440, tvrage: null },
  schedule: { time: '22:00', days: ['Sunday'] },
}

afterEach(() => {
  vi.unstubAllGlobals()
})

test('searches and maps a series response', async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValue(
      new Response(JSON.stringify({ data: [seriesPayload] }), { status: 200 }),
    )
  vi.stubGlobal('fetch', fetchMock)

  await expect(searchSeries('girls')).resolves.toEqual([
    expect.objectContaining({
      id: 139,
      name: 'Girls',
      rating: 7.4,
      image: undefined,
    }),
  ])
  expect(fetchMock).toHaveBeenCalledWith(`${env.apiUrl}/series?search=girls`)
})

test('loads and maps a series detail response', async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValue(
      new Response(JSON.stringify({ data: seriesPayload }), { status: 200 }),
    )
  vi.stubGlobal('fetch', fetchMock)

  await expect(getSeriesDetail('139')).resolves.toMatchObject({
    id: 139,
    name: 'Girls',
    type: 'Scripted',
    network: 'HBO',
  })
  expect(fetchMock).toHaveBeenCalledWith(`${env.apiUrl}/series/139`)
})
