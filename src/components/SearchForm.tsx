import type { ChangeEvent, SubmitEvent } from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function SearchForm({ onSearch }: { onSearch: (query: string) => void }) {
  const [value, setValue] = useState('')

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.value
    setValue(next)
    // Clearing the field brings the catalog back without a submit.
    if (next === '') {
      onSearch('')
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(value.trim())
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="mb-6 flex max-w-md gap-2">
      <Input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="Search shows by name"
        aria-label="Search shows by name"
      />
      <Button type="submit">Search</Button>
    </form>
  )
}
