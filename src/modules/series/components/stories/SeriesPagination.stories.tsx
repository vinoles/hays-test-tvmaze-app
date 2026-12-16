import preview from '../../../../../.storybook/preview'
import { SeriesPagination } from '@/modules/series/components/SeriesPagination'
import { fn } from 'storybook/test'

const meta = preview.meta({
  component: SeriesPagination,
  tags: ['ai-generated'],
  args: { onPageChange: fn(), onPageSizeChange: fn() },
})

export const FirstPage = meta.story({
  args: { page: 1, pageSize: 10, totalItems: 50 },
})

export const MiddlePage = meta.story({
  args: { page: 3, pageSize: 10, totalItems: 50 },
})

export const LastPage = meta.story({
  args: { page: 5, pageSize: 10, totalItems: 50 },
})

export const LargePageSize = meta.story({
  args: { page: 1, pageSize: 100, totalItems: 50 },
})
