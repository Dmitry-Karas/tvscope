import type { ComponentProps } from 'react'
import { cn } from 'cn'

export function ShowGrid({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      className={cn(
        'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
        className,
      )}
      {...props}
    />
  )
}
