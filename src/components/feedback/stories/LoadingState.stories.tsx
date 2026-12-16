import preview from '../../../../.storybook/preview'
import { LoadingState } from '@/components/feedback/LoadingState'

const meta = preview.meta({
  component: LoadingState,
  tags: ['ai-generated'],
})

export const Default = meta.story({
  args: { label: 'Cargando contenido' },
})

export const Searching = meta.story({
  args: { label: 'Buscando series' },
})
