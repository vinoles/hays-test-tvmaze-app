import preview from '../../../../.storybook/preview'
import { EmptyState } from '@/components/feedback/EmptyState'

const meta = preview.meta({
  component: EmptyState,
  tags: ['ai-generated'],
})

export const NoResults = meta.story({
  args: {
    title: 'Sin resultados',
    message: 'No encontramos series para esta búsqueda.',
  },
})

export const Welcome = meta.story({
  args: {
    title: 'Encuentra tu próxima serie favorita',
    message:
      'Busca por nombre y descubre información sobre tus series favoritas.',
    className: 'search-welcome',
  },
})
