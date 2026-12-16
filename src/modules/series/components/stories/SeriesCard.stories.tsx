import preview from '../../../../../.storybook/preview'
import { SeriesCard } from '@/modules/series/components/SeriesCard'
import { seriesSummary, seriesWithoutImage } from './series-story-data'
import './series-card.stories.css'

const meta = preview.meta({
  component: SeriesCard,
  tags: ['ai-generated'],
})

export const Complete = meta.story({
  args: { series: seriesSummary },
  render: (args) => (
    <div className="story-series-card-frame">
      <SeriesCard {...args} />
    </div>
  ),
})

export const WithoutImageOrRating = meta.story({
  args: { series: seriesWithoutImage },
  render: (args) => (
    <div className="story-series-card-frame">
      <SeriesCard {...args} />
    </div>
  ),
})
