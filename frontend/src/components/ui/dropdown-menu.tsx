'use client'

import * as React from 'react'
import { Menu as MenuPrimitive } from '@base-ui/react/menu'
import { Separator as SeparatorPrimitive } from '@base-ui/react/separator'
import { cn } from '@/lib/utils'

/**
 * Shadcn-style dropdown menu built on Base UI's Menu primitive.
 * Structure: Root > Trigger > Portal > Positioner > Popup > List > Item/Separator
 */

const DropdownMenu = MenuPrimitive.Root

const DropdownMenuTrigger = React.forwardRef<
	HTMLButtonElement,
	React.ComponentPropsWithoutRef<typeof MenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
	<MenuPrimitive.Trigger
		ref={ref}
		render={<button className={cn(className)} type='button'>{children}</button>}
		{...props}
	/>
))
DropdownMenuTrigger.displayName = 'DropdownMenuTrigger'

const DropdownMenuContent = React.forwardRef<
	HTMLDivElement,
	React.ComponentPropsWithoutRef<typeof MenuPrimitive.Popup>
>(({ className, children, ...props }, ref) => (
	<MenuPrimitive.Portal>
		<MenuPrimitive.Positioner>
			<MenuPrimitive.Popup
				ref={ref}
				className={cn(
					'z-[49] min-w-[220px] overflow-hidden rounded-md border border-border bg-background p-1 text-foreground shadow-lg',
					'animate-in fade-in duration-200',
					'data-[state=open]:animate-in data-[state=closed]:fade-out data-[state=closed]:duration-200',
					className
				)}
				{...props}
			>
				<MenuPrimitive.List>{children}</MenuPrimitive.List>
			</MenuPrimitive.Popup>
		</MenuPrimitive.Positioner>
	</MenuPrimitive.Portal>
))
DropdownMenuContent.displayName = 'DropdownMenuContent'

const DropdownMenuItem = React.forwardRef<
	HTMLDivElement,
	React.ComponentPropsWithoutRef<typeof MenuPrimitive.Item>
>(({ className, children, ...props }, ref) => (
	<MenuPrimitive.Item
		ref={ref}
		className={cn(
			'relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
			className
		)}
		{...props}
	>
		{children}
	</MenuPrimitive.Item>
))
DropdownMenuItem.displayName = 'DropdownMenuItem'

const DropdownMenuSeparator = React.forwardRef<
	HTMLDivElement,
	React.ComponentPropsWithoutRef<typeof SeparatorPrimitive>
>(({ className, ...props }, ref) => (
	<SeparatorPrimitive
		ref={ref}
		className={cn('-mx-1 h-px bg-border', className)}
		{...props}
	/>
))
DropdownMenuSeparator.displayName = 'DropdownMenuSeparator'

export {
	DropdownMenu,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
}
