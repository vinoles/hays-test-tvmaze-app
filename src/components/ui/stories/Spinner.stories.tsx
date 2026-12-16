import preview from '../../../../.storybook/preview'
import { Spinner } from '@/components/ui/Spinner'

const meta = preview.meta({
  component: Spinner,
  tags: ['ai-generated'],
})

export const Default = meta.story({
  args: { label: 'Cargando' },
})

export const LoadingSeries = meta.story({
  args: { label: 'Cargando series' },
})
