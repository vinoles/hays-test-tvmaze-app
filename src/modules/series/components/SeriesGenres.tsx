import { Badge } from '@/components/ui/Badge'

type SeriesGenresProps = {
  genres: string[]
  className: string
}

export function SeriesGenres({ genres, className }: SeriesGenresProps) {
  return (
    <div className={className}>
      {genres.map((genre) => (
        <Badge key={genre}>{genre}</Badge>
      ))}
    </div>
  )
}
