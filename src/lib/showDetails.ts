import type { Show } from '@/api/tvmaze'

export interface ShowFact {
  label: string
  value: string
}

/** Turns the HTML summary into plain-text paragraphs without empty ones. */
export function getSummaryParagraphs(summary: string | null): string[] {
  const html = (summary ?? '')
    .replace(/\s+/g, ' ')
    .replace(/<\/p>|<br\s*\/?>/gi, '\n')
  const text = new DOMParser().parseFromString(html, 'text/html').body
    .textContent
  return text
    .split('\n')
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}

function formatYears({ premiered, ended, status }: Show): string {
  const start = premiered?.trim().slice(0, 4)
  const end = ended?.trim().slice(0, 4)
  if (!start) {
    return ''
  }
  if (end) {
    return end === start ? start : `${start} – ${end}`
  }
  return status === 'Running' ? `Since ${start}` : start
}

function joinNames(names: (string | undefined)[]): string {
  return names.filter((name) => name?.trim()).join(', ')
}

/** Returns only the facts that TVMaze has a value for. */
export function getShowFacts(show: Show): ShowFact[] {
  const runtime = show.runtime || show.averageRuntime
  const facts = [
    { label: 'Genres', value: joinNames(show.genres) },
    { label: 'Rating', value: show.rating.average?.toString() },
    { label: 'Status', value: show.status },
    { label: 'Years', value: formatYears(show) },
    { label: 'Language', value: show.language },
    {
      label: 'Channel',
      value: joinNames([show.network?.name, show.webChannel?.name]),
    },
    { label: 'Runtime', value: runtime ? `${runtime} min` : null },
    { label: 'Type', value: show.type },
  ]
  return facts.flatMap(({ label, value }) =>
    value?.trim() ? [{ label, value }] : [],
  )
}
