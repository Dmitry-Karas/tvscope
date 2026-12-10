import { useEffect, useState } from 'react'
import { fetchTopShows, type Show } from '@/api/tvmaze'

type TopShowsState =
  | { status: 'loading'; shows: [] }
  | { status: 'success'; shows: Show[] }
  | { status: 'error'; shows: [] }

export function useTopShows(limit: number): TopShowsState {
  const [state, setState] = useState<TopShowsState>({ status: 'loading', shows: [] })

  useEffect(() => {
    const controller = new AbortController()
    fetchTopShows(limit, controller.signal)
      .then((shows) => setState({ status: 'success', shows }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ status: 'error', shows: [] })
        }
      })
    return () => controller.abort()
  }, [limit])

  return state
}
