import { Fragment } from 'react'
import type { Show } from '@/api/tvmaze'
import { ShowPoster } from '@/components/ShowPoster'
import {
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { getShowFacts, getSummaryParagraphs } from '@/lib/showDetails'

/** Render inside a Dialog. */
export function ShowDetails({ show }: { show: Show }) {
  const facts = getShowFacts(show)
  const paragraphs = getSummaryParagraphs(show.summary)

  return (
    // The top padding is a fixed strip for the close button; the rest scrolls below it.
    <DialogContent className="max-h-[calc(100svh-2rem)] grid-rows-[minmax(0,1fr)] px-0 pt-11 sm:max-w-2xl">
      <div className="flex flex-col gap-4 overflow-y-auto px-4 sm:flex-row sm:gap-6">
        <ShowPoster
          show={show}
          className="w-40 shrink-0 self-center rounded-lg sm:w-52 sm:self-start"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <DialogTitle className="text-xl leading-snug break-words">
            {show.name}
          </DialogTitle>
          {facts.length > 0 && (
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
              {facts.map(({ label, value }) => (
                <Fragment key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="break-words">{value}</dd>
                </Fragment>
              ))}
            </dl>
          )}
          {paragraphs.length > 0 && (
            <DialogDescription asChild>
              <div className="space-y-2 leading-relaxed text-popover-foreground">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </DialogDescription>
          )}
        </div>
      </div>
    </DialogContent>
  )
}
