import preview from '../../../../.storybook/preview'
import { fn } from 'storybook/test'
import { ErrorState } from '@/components/feedback/ErrorState'

const meta = preview.meta({
  component: ErrorState,
  tags: ['ai-generated'],
})

export const WithRetry = meta.story({
  args: {
    message: 'No se pudo cargar el contenido.',
    onRetry: fn(),
  },
})

export const WithoutRetry = meta.story({
  args: {
    message: 'La serie solicitada no existe.',
  },
})
