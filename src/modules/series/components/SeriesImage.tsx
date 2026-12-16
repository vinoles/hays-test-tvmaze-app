import type { SeriesImage as SeriesImageData } from '@/modules/series/types/series.types'
import { getSeriesImage } from '@/modules/series/utils/series.utils'

type SeriesImageProps = {
  image?: SeriesImageData
  seriesName: string
  className: string
}

export function SeriesImage({
  image,
  seriesName,
  className,
}: SeriesImageProps) {
  const imageUrl = getSeriesImage(image)

  return (
    <div className={className}>
      {imageUrl ? (
        <img src={imageUrl} alt={`Póster de ${seriesName}`} />
      ) : (
        <span>Sin imagen</span>
      )}
    </div>
  )
}
