import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import type { SeriesSummary } from '@/modules/series/types/series.types'
import { getSeriesImage } from '@/modules/series/utils/series.utils'

export function SeriesCard({ series }: { series: SeriesSummary }) {
  const image = getSeriesImage(series.image)

  return (
    <Card className="series-card">
      <Link to={`/series/${series.id}`}>
        <div className="series-card__image">
          {image ? (
            <img src={image} alt={`Póster de ${series.name}`} />
          ) : (
            <span>Sin imagen</span>
          )}
        </div>
        <div className="series-card__content">
          <h2>{series.name}</h2>
          <div className="series-card__genres">
            {series.genres.map((genre) => (
              <Badge key={genre}>{genre}</Badge>
            ))}
          </div>
          <p className="series-card__rating">
            ★ {series.rating ?? 'Sin puntuación'}
          </p>
        </div>
      </Link>
    </Card>
  )
}
