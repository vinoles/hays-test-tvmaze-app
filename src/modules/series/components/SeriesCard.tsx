import { Link } from 'react-router'
import { Card } from '@/components/ui/Card'
import { SeriesGenres } from '@/modules/series/components/SeriesGenres'
import { SeriesImage } from '@/modules/series/components/SeriesImage'
import { SeriesRating } from '@/modules/series/components/SeriesRating'
import type { SeriesSummary } from '@/modules/series/types/series.types'

export function SeriesCard({ series }: { series: SeriesSummary }) {
  return (
    <Card className="series-card">
      <Link to={`/series/${series.id}`}>
        <SeriesImage
          image={series.image}
          seriesName={series.name}
          className="series-card__image"
        />
        <div className="series-card__content">
          <h2>{series.name}</h2>
          <SeriesGenres
            genres={series.genres}
            className="series-card__genres"
          />
          <SeriesRating
            rating={series.rating}
            className="series-card__rating"
          />
        </div>
      </Link>
    </Card>
  )
}
