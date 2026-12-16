import { SeriesCard } from './SeriesCard'
import type { SeriesSummary } from '@/modules/series/types/series.types'

export function SeriesGrid({ series }: { series: SeriesSummary[] }) {
  return (
    <div className="series-grid">
      {series.map((item) => (
        <SeriesCard key={item.id} series={item} />
      ))}
    </div>
  )
}
