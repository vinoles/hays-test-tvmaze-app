import preview from '../../../../../.storybook/preview'
import { Card } from '@/components/ui/Card'
import { SeriesImage } from '@/modules/series/components/SeriesImage'
import { seriesSummary, seriesWithoutImage } from './series-story-data'
import './series-image.stories.css'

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
  render: (args) => (
    <Card className="series-card story-series-image-frame">
      <SeriesImage {...args} />
    </Card>
  ),
})

export const Fallback = meta.story({
  args: {
    image: seriesWithoutImage.image,
    seriesName: seriesWithoutImage.name,
    className: 'series-card__image',
  },
  render: (args) => (
    <Card className="series-card story-series-image-frame">
      <SeriesImage {...args} />
    </Card>
  ),
})
