import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import type { Show } from '@/api/tvmaze'
import { ShowDetails } from '@/components/ShowDetails'
import { ShowPoster } from '@/components/ShowPoster'
import { cardClassName, cardContentClassName } from '@/components/showCardLayout'
import { cn } from 'cn'

export function ShowCard({ show }: { show: Show }) {
  return (
    <Dialog>
      {/* Card drops its top padding only for an <img> first child, not for the placeholder. */}
      <Card
        className={cn(
          cardClassName,
          'relative cursor-pointer transition duration-200 hover:shadow-xl hover:ring-foreground/40 dark:hover:ring-foreground/50 motion-safe:hover:scale-103',
          'has-focus-visible:ring-3 has-focus-visible:ring-ring dark:has-focus-visible:ring-ring',
          !show.image && 'pt-0',
        )}
      >
        <ShowPoster show={show} />
        <CardContent className={cardContentClassName}>
          <CardTitle className="line-clamp-2">{show.name}</CardTitle>
        </CardContent>
        {/* Covers the whole card. Card clips overflow, so the card itself shows the focus ring. */}
        <DialogTrigger
          aria-label={show.name}
          className="absolute inset-0 cursor-pointer outline-none"
        />
      </Card>
      <ShowDetails show={show} />
    </Dialog>
  )
}
