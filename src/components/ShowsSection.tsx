import { ShowCard } from '@/components/ShowCard'
import { ShowCardSkeleton } from '@/components/ShowCardSkeleton'
import { ShowGrid } from '@/components/ShowGrid'
import { useTopShows } from '@/hooks/useTopShows'

const SECTION_LABEL = 'Top rated shows'

export function ShowsSection({ count }: { count: number }) {
  const { status, shows } = useTopShows(count)

  if (status === 'error') {
    return (
      <p role="alert" className="text-destructive">
        Could not load shows.
      </p>
    )
  }

  if (status === 'loading') {
    return (
      <section aria-busy="true" aria-label={SECTION_LABEL}>
        <p className="sr-only" role="status">
          Loading shows…
        </p>
        <ShowGrid>
          {Array.from({ length: count }, (_, i) => (
            <li key={i}>
              <ShowCardSkeleton />
            </li>
          ))}
        </ShowGrid>
      </section>
    )
  }

  if (shows.length === 0) {
    return <p className="text-muted-foreground">No shows found.</p>
  }

  return (
    <section aria-busy="false" aria-label={SECTION_LABEL}>
      <ShowGrid>
        {shows.map((show) => (
          <li key={show.id}>
            <ShowCard show={show} />
          </li>
        ))}
      </ShowGrid>
    </section>
  )
}
