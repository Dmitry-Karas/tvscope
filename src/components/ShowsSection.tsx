import { ShowCard } from '@/components/ShowCard'
import { ShowCardSkeleton } from '@/components/ShowCardSkeleton'
import { ShowGrid } from '@/components/ShowGrid'
import type { Show } from '@/api/tvmaze'

interface ShowsSectionProps {
  status: 'loading' | 'success' | 'error'
  shows: Show[]
  label: string
  skeletonCount: number
  emptyMessage: string
}

export function ShowsSection({
  status,
  shows,
  label,
  skeletonCount,
  emptyMessage,
}: ShowsSectionProps) {
  if (status === 'error') {
    return (
      <p role="alert" className="text-destructive">
        Could not load shows.
      </p>
    )
  }

  if (status === 'loading') {
    return (
      <section aria-busy="true" aria-label={label}>
        <p className="sr-only" role="status">
          Loading shows…
        </p>
        <ShowGrid>
          {Array.from({ length: skeletonCount }, (_, i) => (
            <li key={i}>
              <ShowCardSkeleton />
            </li>
          ))}
        </ShowGrid>
      </section>
    )
  }

  if (shows.length === 0) {
    return (
      <p role="status" className="break-words text-muted-foreground">
        {emptyMessage}
      </p>
    )
  }

  return (
    <section aria-busy="false" aria-label={label}>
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
