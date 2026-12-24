import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const actionButtonVariants = cva('', {
  variants: {
    variant: {
      primary: 'primary-btn',
      secondary: 'secondary-btn',
      solid: 'border border-primary bg-primary font-medium text-primary-foreground hover:bg-primary/80',
      outline: 'border border-input bg-background font-medium hover:bg-accent',
      surface: 'border border-line bg-white font-medium text-ink hover:bg-canvas',
      brand: 'bg-brand font-medium text-white hover:bg-brand-dark',
      success: 'bg-success font-medium text-white hover:bg-success-dark',
      danger: 'border border-red-200 bg-red-50 font-medium text-red-700 hover:bg-red-100',
      icon: 'inline-flex items-center justify-center rounded-lg text-ink-soft',
    },
    size: {
      md: 'px-4 py-2 text-sm',
      lg: 'px-4 py-2.5 text-sm',
      sm: 'px-3 py-1.5 text-xs',
      compact: 'h-9 px-3 text-xs',
      icon: 'size-8',
    },
  },
})

export function ActionButton({
  variant,
  size,
  className,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof actionButtonVariants>) {
  return (
    <button
      className={cn(actionButtonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
