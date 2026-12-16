import preview from '../../../../../.storybook/preview'
import { SeriesDetail } from '@/modules/series/components/SeriesDetail'
import { seriesDetail, seriesWithoutImage } from './series-story-data'

const meta = preview.meta({
  component: SeriesDetail,
  tags: ['ai-generated'],
})

export const Complete = meta.story({
  args: { series: seriesDetail },
})

export const OptionalData = meta.story({
  args: {
    series: {
      ...seriesDetail,
      ...seriesWithoutImage,
      type: 'Documentary',
      genres: [],
      language: undefined,
      status: undefined,
      premiered: undefined,
      ended: undefined,
      network: undefined,
      schedule: undefined,
      officialSite: undefined,
    },
  },
})
