import { Button } from '../../../components/ui/Button'

const pageSizeOptions = [5, 10, 20, 50, 100]

type SeriesPaginationProps = {
  page: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
  selectId?: string
}

export function SeriesPagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  selectId = 'series-page-size',
}: SeriesPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))

  return (
    <div className="series-pagination" aria-label="Paginación de resultados">
      <label htmlFor={selectId}>Series por página</label>
      <select
        id={selectId}
        value={pageSize}
        onChange={(event) => onPageSizeChange(Number(event.target.value))}
      >
        {pageSizeOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <div className="series-pagination__controls">
        <Button
          variant="secondary"
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          Anterior
        </Button>
        <span>
          Página {page} de {totalPages}
        </span>
        <Button
          variant="secondary"
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Siguiente
        </Button>
      </div>
    </div>
  )
}
