import { Input } from '../../../components/ui/Input'

type SeriesSearchProps = {
  value: string
  onChange: (value: string) => void
}

export function SeriesSearch({ value, onChange }: SeriesSearchProps) {
  return (
    <div className="series-search" role="search">
      <label htmlFor="series-query">Buscar series</label>
      <div className="series-search__controls">
        <Input
          id="series-query"
          name="query"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Por ejemplo, Breaking Bad"
        />
      </div>
    </div>
  )
}
