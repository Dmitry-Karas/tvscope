import { useEffect, useState } from 'react'
import { searchShows, type Show } from '@/api/tvmaze'

type SearchShowsState =
  | { status: 'loading'; shows: [] }
  | { status: 'success'; shows: Show[] }
  | { status: 'error'; shows: [] }

export function useSearchShows(query: string): SearchShowsState {
  const [state, setState] = useState<SearchShowsState>({ status: 'loading', shows: [] })

  useEffect(() => {
    const controller = new AbortController()
    searchShows(query, controller.signal)
      .then((shows) => setState({ status: 'success', shows }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ status: 'error', shows: [] })
        }
      })
    return () => controller.abort()
  }, [query])

  return state
}
