'use client'

import { Toaster as Sonner, type ToasterProps } from 'sonner'

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme='light'
      dir='rtl'
      position='bottom-center'
      richColors
      style={{ fontFamily: 'inherit' }}
      toastOptions={{
        style: { fontFamily: 'inherit' },
        classNames: {
          toast: '!select-none !rounded-xl !border !border-border !shadow-xl',
          title: '!select-none !text-sm !font-bold',
          description: '!select-none !text-xs',
        },
      }}
      {...props}
    />
  )
}
