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
    <Card className={cardClassName}>
      <img
        src={show.image?.medium}
        alt={show.name}
        loading="lazy"
        width={POSTER_WIDTH}
        height={POSTER_HEIGHT}
        style={posterStyle}
        className={cn(posterClassName, 'object-cover')}
      />
      <CardContent className={cardContentClassName}>
        <CardTitle className="line-clamp-2">{show.name}</CardTitle>
      </CardContent>
    </Card>
  )
}
