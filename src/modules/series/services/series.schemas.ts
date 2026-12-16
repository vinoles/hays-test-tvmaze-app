import { z } from 'zod'

const nullableString = z.string().nullable()

export const tvMazeShowSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string(),
  language: nullableString,
  genres: z.array(z.string()),
  status: nullableString,
  runtime: z.number().nullable(),
  averageRuntime: z.number().nullable(),
  premiered: nullableString,
  ended: nullableString,
  officialSite: nullableString,
  schedule: z.object({ time: z.string(), days: z.array(z.string()) }),
  rating: z.object({ average: z.number().nullable() }),
  network: z.object({ name: z.string() }).nullable(),
  webChannel: z.object({ name: z.string() }).nullable(),
  image: z.object({ medium: z.string(), original: z.string() }).nullable(),
  summary: nullableString,
})

export const tvMazeSearchResultSchema = z.object({
  score: z.number(),
  show: tvMazeShowSchema,
})

export const tvMazeSearchResponseSchema = z.array(tvMazeSearchResultSchema)

export const apiSeriesSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string().nullable(),
  language: nullableString,
  genres: z.array(z.string()),
  status: nullableString,
  runtime: z.number().nullable(),
  average_runtime: z.number().nullable(),
  premiered: nullableString,
  ended: nullableString,
  official_site: nullableString,
  image: z
    .object({
      medium: z.string().nullable().optional(),
      original: z.string().nullable().optional(),
    })
    .nullable(),
  summary: nullableString,
  rating: z.number().nullable(),
  network: z.record(z.string(), z.unknown()).nullable(),
  web_channel: z.record(z.string(), z.unknown()).nullable(),
  schedule: z
    .object({
      time: z.string().nullable().optional(),
      days: z.array(z.string()).optional(),
    })
    .nullable(),
})

export const apiSearchResponseSchema = z.object({
  data: z.array(apiSeriesSchema),
})

export type TvMazeShow = z.infer<typeof tvMazeShowSchema>
export type TvMazeSearchResult = z.infer<typeof tvMazeSearchResultSchema>
export type ApiSeries = z.infer<typeof apiSeriesSchema>
