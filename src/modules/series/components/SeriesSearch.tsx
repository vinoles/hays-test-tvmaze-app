import type { FormEvent } from 'react'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'

type SeriesSearchProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

export function SeriesSearch({ value, onChange, onSubmit }: SeriesSearchProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="series-search" onSubmit={handleSubmit} role="search">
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
        <Button type="submit">Buscar</Button>
      </div>
    </form>
  )
}
