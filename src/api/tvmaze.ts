const API_BASE = 'https://api.tvmaze.com'

export interface Show {
  id: number
  name: string
  type: string | null
  language: string | null
  genres: string[]
  status: string | null
  runtime: number | null
  averageRuntime: number | null
  /** ISO dates, for example "2013-06-24". */
  premiered: string | null
  ended: string | null
  network: { name: string } | null
  webChannel: { name: string } | null
  image: { medium: string; original: string } | null
  rating: { average: number | null }
  /** HTML. */
  summary: string | null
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

/** Keeps only letters and digits, so "Spider-Man" equals "spider man". */
function normalizeName(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}]/gu, '')
    .toLowerCase()
}

/**
 * Searches TVMaze by show name. The API search is fuzzy, so only shows
 * whose name contains `query` are kept, in the API's relevance order.
 * Case, spaces, punctuation and diacritics are ignored.
 */
export async function searchShows(
  query: string,
  signal?: AbortSignal,
): Promise<Show[]> {
  const res = await fetch(
    `${API_BASE}/search/shows?q=${encodeURIComponent(query)}`,
    { signal },
  )
  if (!res.ok) {
    throw new Error(`TVMaze request failed: ${res.status}`)
  }
  const results = (await res.json()) as { score: number; show: Show }[]
  const needle = normalizeName(query)
  // A query without letters or digits would match every name.
  if (needle === '') {
    return []
  }
  return results
    .map(({ show }) => show)
    .filter((show) => normalizeName(show.name).includes(needle))
}
