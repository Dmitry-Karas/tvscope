const API_BASE = 'https://api.tvmaze.com'

export interface Show {
  id: number
  name: string
  image: { medium: string; original: string } | null
  rating: { average: number | null }
}

/**
 * Loads the first page of the TVMaze show index and returns the
 * `limit` best-rated shows that have a poster.
 */
export async function fetchTopShows(
  limit: number,
  signal?: AbortSignal,
): Promise<Show[]> {
  const res = await fetch(`${API_BASE}/shows?page=0`, { signal })
  if (!res.ok) {
    throw new Error(`TVMaze request failed: ${res.status}`)
  }
  const shows = (await res.json()) as Show[]
  return shows
    .filter((show) => show.image !== null)
    .sort(
      (a, b) =>
        (b.rating.average ?? -Infinity) - (a.rating.average ?? -Infinity),
    )
    .slice(0, limit)
}
