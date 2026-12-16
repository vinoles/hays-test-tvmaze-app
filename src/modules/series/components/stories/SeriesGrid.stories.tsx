import preview from '../../../../../.storybook/preview'
import { SeriesGrid } from '@/modules/series/components/SeriesGrid'
import { seriesSummary, seriesWithoutImage } from './series-story-data'

const meta = preview.meta({
  component: SeriesGrid,
  tags: ['ai-generated'],
})

export const MultipleResults = meta.story({
  args: {
    series: [
      seriesSummary,
      { ...seriesSummary, id: 41734, name: 'GIRLS', rating: undefined },
      { ...seriesWithoutImage, id: 41735 },
    ],
  },
})
