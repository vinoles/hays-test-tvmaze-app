import preview from '../../../../../.storybook/preview'
import { SeriesRating } from '@/modules/series/components/SeriesRating'
import { seriesSummary } from './series-story-data'

const meta = preview.meta({
  component: SeriesRating,
  tags: ['ai-generated'],
})

export const Rated = meta.story({
  args: { rating: seriesSummary.rating, className: 'series-card__rating' },
})

export const WithoutRating = meta.story({
  args: { rating: undefined, className: 'series-card__rating' },
})
