import type { CSSProperties } from 'react'

// Shared layout, border and shadow of ShowCard and ShowCardSkeleton, so both look the same.
// The poster size and style are also used in the details dialog, through ShowPoster.
// Black shadows do not show on the dark background, so the dark theme uses a light glow.
export const POSTER_WIDTH = 210
export const POSTER_HEIGHT = 295

export const posterStyle: CSSProperties = {
  aspectRatio: `${POSTER_WIDTH} / ${POSTER_HEIGHT}`,
}

export const cardClassName =
  'gap-3 pb-3 shadow-md ring-foreground/20 dark:shadow-foreground/15 dark:ring-foreground/25'
export const posterClassName = 'w-full'
export const cardContentClassName = 'px-3'
