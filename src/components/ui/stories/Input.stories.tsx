import preview from '../../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Input } from '@/components/ui/Input'

const meta = preview.meta({
  component: Input,
  tags: ['ai-generated'],
})

export const Empty = meta.story({
  args: { 'aria-label': 'Buscar series', placeholder: 'Por ejemplo, Girls' },
})

export const WithValue = meta.story({
  args: { 'aria-label': 'Buscar series', value: 'Girls', readOnly: true },
})

export const SearchInteraction = meta.story({
  args: { 'aria-label': 'Buscar series', type: 'search' },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: 'Buscar series' })
    await userEvent.type(input, 'Girls')
    await expect(input).toHaveValue('Girls')
  },
})
