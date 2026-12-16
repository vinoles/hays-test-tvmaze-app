import { Link } from 'react-router'
import { SeriesGenres } from '@/modules/series/components/SeriesGenres'
import { SeriesImage } from '@/modules/series/components/SeriesImage'
import { SeriesRating } from '@/modules/series/components/SeriesRating'
import type { SeriesDetail as SeriesDetailData } from '@/modules/series/types/series.types'
import { stripHtml } from '@/modules/series/utils/series.utils'
import { formatDate } from '@/utils/formatDate'

export function SeriesDetail({ series }: { series: SeriesDetailData }) {
  return (
    <article className="series-detail">
      <Link className="back-link" to="/series">
        ← Volver a series
      </Link>
      <div className="series-detail__hero">
        <SeriesImage
          image={series.image}
          seriesName={series.name}
          className="series-detail__image"
        />
        <div>
          <p className="eyebrow">{series.type}</p>
          <h1>{series.name}</h1>
          <SeriesGenres
            genres={series.genres}
            className="series-detail__genres"
          />
          <SeriesRating
            rating={series.rating}
            className="series-detail__rating"
          />
          <p className="series-detail__summary">{stripHtml(series.summary)}</p>
        </div>
      </div>
      <dl className="series-detail__facts">
        <div>
          <dt>Estado</dt>
          <dd>{series.status ?? '—'}</dd>
        </div>
        <div>
          <dt>Idioma</dt>
          <dd>{series.language ?? '—'}</dd>
        </div>
        <div>
          <dt>Estreno</dt>
          <dd>{formatDate(series.premiered)}</dd>
        </div>
        <div>
          <dt>Final</dt>
          <dd>{formatDate(series.ended)}</dd>
        </div>
        <div>
          <dt>Duración</dt>
          <dd>{series.runtime ? `${series.runtime} min` : '—'}</dd>
        </div>
        <div>
          <dt>Emisión</dt>
          <dd>{series.schedule ?? '—'}</dd>
        </div>
        <div>
          <dt>Cadena</dt>
          <dd>{series.network ?? series.webChannel ?? '—'}</dd>
        </div>
      </dl>
      {series.officialSite ? (
        <a
          className="button button--secondary"
          href={series.officialSite}
          target="_blank"
          rel="noreferrer"
        >
          Sitio oficial
        </a>
      ) : null}
    </article>
  )
}
