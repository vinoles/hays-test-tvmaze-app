import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import type { SeriesDetail as SeriesDetailData } from '@/modules/series/types/series.types'
import { getSeriesImage, stripHtml } from '@/modules/series/utils/series.utils'
import { formatDate } from '@/utils/formatDate'

export function SeriesDetail({ series }: { series: SeriesDetailData }) {
  const image = getSeriesImage(series.image)

  return (
    <article className="series-detail">
      <Link className="back-link" to="/series">
        ← Volver a series
      </Link>
      <div className="series-detail__hero">
        <div className="series-detail__image">
          {image ? (
            <img src={image} alt={`Póster de ${series.name}`} />
          ) : (
            <span>Sin imagen</span>
          )}
        </div>
        <div>
          <p className="eyebrow">{series.type}</p>
          <h1>{series.name}</h1>
          <div className="series-detail__genres">
            {series.genres.map((genre) => (
              <Badge key={genre}>{genre}</Badge>
            ))}
          </div>
          <p className="series-detail__rating">
            ★ {series.rating ?? 'Sin puntuación'}
          </p>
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
