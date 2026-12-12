import { Card, CardContent, CardTitle } from '@/components/ui/card'
import type { Show } from '@/api/tvmaze'
import {
  POSTER_HEIGHT,
  POSTER_WIDTH,
  posterStyle,
  cardClassName,
  cardContentClassName,
  posterClassName,
} from '@/components/showCardLayout'
import { cn } from 'cn'

export function ShowCard({ show }: { show: Show }) {
  return (
    // Card drops its top padding only for an <img> first child, not for the placeholder.
    <Card className={cn(cardClassName, !show.image && 'pt-0')}>
      {show.image ? (
        <img
          src={show.image.medium}
          alt={show.name}
          loading="lazy"
          width={POSTER_WIDTH}
          height={POSTER_HEIGHT}
          style={posterStyle}
          className={cn(posterClassName, 'object-cover')}
        />
      ) : (
        <div
          style={posterStyle}
          className={cn(
            posterClassName,
            'flex items-center justify-center bg-muted text-muted-foreground',
          )}
        >
          No poster
        </div>
      )}
      <CardContent className={cardContentClassName}>
        <CardTitle className="line-clamp-2">{show.name}</CardTitle>
      </CardContent>
    </Card>
  )
}
