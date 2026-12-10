import type { CSSProperties } from 'react'

// Shared layout of ShowCard and ShowCardSkeleton, so both keep the same shape.
export const POSTER_WIDTH = 210
export const POSTER_HEIGHT = 295

export const posterStyle: CSSProperties = {
  aspectRatio: `${POSTER_WIDTH} / ${POSTER_HEIGHT}`,
}

export const cardClassName = 'gap-3 pb-3'
export const posterClassName = 'w-full'
export const cardContentClassName = 'px-3'
