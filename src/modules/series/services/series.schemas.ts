import { z } from 'zod'

const nullableString = z.string().nullable()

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
  externals: z
    .object({
      tvrage: z.number().nullable().optional(),
      thetvdb: z.number().nullable().optional(),
      imdb: z.string().nullable().optional(),
    })
    .nullable(),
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

export const apiDetailResponseSchema = z.object({
  data: apiSeriesSchema,
})

export type ApiSeries = z.infer<typeof apiSeriesSchema>
