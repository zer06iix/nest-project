'use client'

import * as React from 'react'
import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { cn } from '@/lib/utils'

/**
 * Right-hand slide-in panel built on Base UI's Drawer.
 * Structure: Root > Trigger, Portal > (Backdrop, Viewport > Popup > Content)
 */

function Sheet(props: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  // Slide in from the right and swipe right to dismiss
  return (
    <DrawerPrimitive.Root
      swipeDirection='right'
      {...props}
    />
  )
}

const SheetTrigger = DrawerPrimitive.Trigger
const SheetClose = DrawerPrimitive.Close

const SheetOverlay = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Backdrop>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Backdrop
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300',
      'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
      className
    )}
    {...props}
  />
))
SheetOverlay.displayName = 'SheetOverlay'

const SheetContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Popup>
>(({ className, children, ...props }, ref) => (
  <DrawerPrimitive.Portal>
    <SheetOverlay />
    <DrawerPrimitive.Viewport className='fixed inset-0 z-50 flex items-stretch justify-end'>
      <DrawerPrimitive.Popup
        ref={ref}
        className={cn(
          'h-full w-full max-w-lg border-l border-border bg-background shadow-lg outline-none',
          'transition-transform duration-300 ease-out',
          'data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full',
          className
        )}
        {...props}
      >
        <DrawerPrimitive.Content className='flex h-full flex-col gap-4 p-6'>
          {children}
        </DrawerPrimitive.Content>
      </DrawerPrimitive.Popup>
    </DrawerPrimitive.Viewport>
  </DrawerPrimitive.Portal>
))
SheetContent.displayName = 'SheetContent'

const SheetTitle = DrawerPrimitive.Title
const SheetDescription = DrawerPrimitive.Description

export { Sheet, SheetTrigger, SheetClose, SheetOverlay, SheetContent, SheetTitle, SheetDescription }
