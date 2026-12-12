import { ShowsSection } from '@/components/ShowsSection'
import { useSearchShows } from '@/hooks/useSearchShows'

// The TVMaze search returns at most 10 shows.
const SKELETON_COUNT = 10

/** Render with a new `key` per submit so that each search starts from loading. */
export function SearchResults({ query }: { query: string }) {
  const { status, shows } = useSearchShows(query)

  return (
    <ShowsSection
      status={status}
      shows={shows}
      label="Search results"
      skeletonCount={SKELETON_COUNT}
      emptyMessage={`No shows found for “${query}”.`}
    />
  )
}
