import preview from '../../../../.storybook/preview'
import { Badge } from '@/components/ui/Badge'

const meta = preview.meta({
  component: Badge,
  tags: ['ai-generated'],
})

export const Genre = meta.story({
  args: { children: 'Drama' },
})

export const LongLabel = meta.story({
  args: { children: 'Ciencia ficción y fantasía' },
})
