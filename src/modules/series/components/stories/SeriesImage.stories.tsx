import preview from '../../../../../.storybook/preview'
import { SeriesImage } from '../SeriesImage'
import { seriesSummary, seriesWithoutImage } from './series-story-data'

const meta = preview.meta({
  component: SeriesImage,
  tags: ['ai-generated'],
})

export const Available = meta.story({
  args: {
    image: seriesSummary.image,
    seriesName: seriesSummary.name,
    className: 'series-card__image',
  },
})

export const Fallback = meta.story({
  args: {
    image: seriesWithoutImage.image,
    seriesName: seriesWithoutImage.name,
    className: 'series-card__image',
  },
})
