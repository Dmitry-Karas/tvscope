import type { Show } from '@/api/tvmaze'
import {
  POSTER_HEIGHT,
  POSTER_WIDTH,
  posterClassName,
  posterStyle,
} from '@/components/showCardLayout'
import { cn } from 'cn'

interface ShowPosterProps {
  show: Show
  className?: string
}

export function ShowPoster({ show, className }: ShowPosterProps) {
  return show.image ? (
    <img
      src={show.image.medium}
      alt={show.name}
      loading="lazy"
      width={POSTER_WIDTH}
      height={POSTER_HEIGHT}
      style={posterStyle}
      className={cn(posterClassName, 'object-cover', className)}
    />
  ) : (
    <div
      style={posterStyle}
      className={cn(
        posterClassName,
        'flex items-center justify-center bg-muted text-foreground/70',
        className,
      )}
    >
      No poster
    </div>
  )
}
