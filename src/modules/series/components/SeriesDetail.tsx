import { Link } from 'react-router'
import { SeriesGenres } from '@/modules/series/components/SeriesGenres'
import { SeriesImage } from '@/modules/series/components/SeriesImage'
import { SeriesRating } from '@/modules/series/components/SeriesRating'
import type { SeriesDetail as SeriesDetailData } from '@/modules/series/types/series.types'
import { stripHtml } from '@/modules/series/utils/series.utils'
import { formatDate } from '@/utils/formatDate'

type SeriesFactProps = {
  label: string
  value: string
}

function SeriesFact({ label, value }: SeriesFactProps) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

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
        <SeriesFact label="Estado" value={series.status ?? '—'} />
        <SeriesFact label="Idioma" value={series.language ?? '—'} />
        <SeriesFact label="Estreno" value={formatDate(series.premiered)} />
        <SeriesFact label="Final" value={formatDate(series.ended)} />
        <SeriesFact
          label="Duración"
          value={series.runtime ? `${series.runtime} min` : '—'}
        />
        <SeriesFact label="Emisión" value={series.schedule ?? '—'} />
        <SeriesFact
          label="Cadena"
          value={series.network ?? series.webChannel ?? '—'}
        />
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
