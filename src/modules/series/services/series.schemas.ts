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

export type TvMazeShow = z.infer<typeof tvMazeShowSchema>
export type TvMazeSearchResult = z.infer<typeof tvMazeSearchResultSchema>
