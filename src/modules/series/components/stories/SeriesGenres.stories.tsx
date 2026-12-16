import preview from '../../../../../.storybook/preview'
import { SeriesGenres } from '@/modules/series/components/SeriesGenres'
import { seriesSummary } from './series-story-data'

const meta = preview.meta({
  component: SeriesGenres,
  tags: ['ai-generated'],
})

export const MultipleGenres = meta.story({
  args: { genres: seriesSummary.genres, className: 'series-card__genres' },
})

export const Empty = meta.story({
  args: { genres: [], className: 'series-card__genres' },
})
