import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  cardClassName,
  cardContentClassName,
  posterClassName,
  posterStyle,
} from '@/components/showCardLayout'
import { cn } from 'cn'

export function ShowCardSkeleton() {
  return (
    <Card className={cardClassName} aria-hidden="true">
      <Skeleton
        className={cn(posterClassName, 'rounded-none')}
        style={posterStyle}
      />
      <CardContent className={cardContentClassName}>
        <Skeleton className="h-5 w-3/4" />
      </CardContent>
    </Card>
  )
}
