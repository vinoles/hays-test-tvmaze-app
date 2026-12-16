type SeriesRatingProps = {
  rating?: number
  className: string
}

export function SeriesRating({ rating, className }: SeriesRatingProps) {
  return <p className={className}>★ {rating ?? 'Sin puntuación'}</p>
}
