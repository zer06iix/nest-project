'use client'

import * as React from 'react'
import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area'
import { cn } from '@/lib/utils'

const ScrollBar = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Scrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
  <ScrollAreaPrimitive.Scrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      'absolute flex touch-none select-none p-px opacity-0 transition-opacity duration-150',
      'data-[hovering]:opacity-100 data-[scrolling]:opacity-100',
      orientation === 'vertical'
        ? 'bottom-0 right-0 top-0 w-2.5'
        : 'bottom-0 left-0 right-0 h-2.5 flex-col',
      className
    )}
    {...props}
  >
    <ScrollAreaPrimitive.Thumb className='relative flex-1 rounded-full bg-border' />
  </ScrollAreaPrimitive.Scrollbar>
))
ScrollBar.displayName = 'ScrollBar'

const ScrollArea = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <ScrollAreaPrimitive.Root
    ref={ref}
    className={cn('relative overflow-hidden rounded-md border', className)}
    {...props}
  >
    <ScrollAreaPrimitive.Viewport className='size-full rounded-[inherit] overscroll-contain'>
      <ScrollAreaPrimitive.Content>{children}</ScrollAreaPrimitive.Content>
    </ScrollAreaPrimitive.Viewport>
    <ScrollBar orientation='vertical' />
    <ScrollBar orientation='horizontal' />
    <ScrollAreaPrimitive.Corner />
  </ScrollAreaPrimitive.Root>
))
ScrollArea.displayName = 'ScrollArea'

export { ScrollArea, ScrollBar }
