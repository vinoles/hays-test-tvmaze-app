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

export const apiSearchResponseSchema = z
  .object({
    data: z.array(apiSeriesSchema),
  })
  .transform(({ data }) => data)

export const apiSeriesDetailSchema = apiSeriesSchema.transform((series) => ({
  id: series.id,
  name: series.name,
  type: series.type ?? 'Serie',
  language: series.language ?? undefined,
  status: series.status ?? undefined,
  genres: series.genres,
  rating: series.rating ?? undefined,
  runtime: series.runtime ?? undefined,
  averageRuntime: series.average_runtime ?? undefined,
  premiered: series.premiered ?? undefined,
  ended: series.ended ?? undefined,
  officialSite: series.official_site ?? undefined,
  network:
    typeof series.network?.name === 'string' ? series.network.name : undefined,
  webChannel:
    typeof series.web_channel?.name === 'string'
      ? series.web_channel.name
      : undefined,
  schedule: series.schedule?.time
    ? `${series.schedule.time}${
        series.schedule.days?.length
          ? ` (${series.schedule.days.join(', ')})`
          : ''
      }`
    : undefined,
  image: series.image
    ? {
        medium: series.image.medium ?? undefined,
        original: series.image.original ?? undefined,
      }
    : undefined,
  summary: series.summary ?? undefined,
}))

export const apiDetailResponseSchema = z
  .object({
    data: apiSeriesDetailSchema,
  })
  .transform(({ data }) => data)

export type ApiSeries = z.infer<typeof apiSeriesSchema>
