import { useState } from 'react'
import { SearchForm } from '@/components/SearchForm'
import { SearchResults } from '@/components/SearchResults'
import { ShowsSection } from '@/components/ShowsSection'
import { ThemeSwitch } from '@/components/ThemeSwitch'
import { useTopShows } from '@/hooks/useTopShows'

const SHOW_COUNT = 20

function App() {
  const { status, shows } = useTopShows(SHOW_COUNT)
  // `id` changes on every submit, so repeating a failed query retries it.
  const [search, setSearch] = useState({ id: 0, query: '' })

  function handleSearch(query: string) {
    setSearch((prev) => ({ id: prev.id + 1, query }))
  }

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="font-heading text-2xl font-semibold">tvscope</h1>
          <ThemeSwitch />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <SearchForm onSearch={handleSearch} />
        {search.query ? (
          <SearchResults key={search.id} query={search.query} />
        ) : (
          <ShowsSection
            status={status}
            shows={shows}
            label="Top rated shows"
            skeletonCount={SHOW_COUNT}
            emptyMessage="No shows found."
          />
        )}
      </main>

      {/* The TVMaze API license (CC BY-SA) requires a link back to TVmaze. */}
      <footer className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-muted-foreground">
          Data from{' '}
          <a
            href="https://www.tvmaze.com"
            className="rounded-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"
          >
            TVmaze
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
