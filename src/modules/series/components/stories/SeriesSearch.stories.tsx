import preview from '../../../../../.storybook/preview'
import { SeriesSearch } from '@/modules/series/components/SeriesSearch'
import { fn } from 'storybook/test'

const meta = preview.meta({
  component: SeriesSearch,
  tags: ['ai-generated'],
  args: { onChange: fn() },
})

export const Empty = meta.story({
  args: { value: '' },
})

export const WithQuery = meta.story({
  args: { value: 'Girls' },
})

export const SearchInteraction = meta.story({
  args: { value: '' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('searchbox', { name: 'Buscar series' }),
      'Girls',
    )
  },
})
