import preview from '../../../../../.storybook/preview'
import { SeriesCard } from '../SeriesCard'
import { seriesSummary, seriesWithoutImage } from './series-story-data'

const meta = preview.meta({
  component: SeriesCard,
  tags: ['ai-generated'],
})

export const Complete = meta.story({
  args: { series: seriesSummary },
})

export const WithoutImageOrRating = meta.story({
  args: { series: seriesWithoutImage },
})
