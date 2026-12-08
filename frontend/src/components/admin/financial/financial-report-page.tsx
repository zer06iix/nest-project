'use client'

import { CircleDollarSign } from 'lucide-react'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { notifySoon } from '@/lib/notify'

const FIGURES = [
  { label: 'کلیک خروجی', value: '۱٬۲۸۴٬۶۶۰' },
  { label: 'ارجاع موفق', value: '۸۶٬۹۱۰' },
  { label: 'کمپین فعال', value: '۱۲' },
]

export function FinancialReportPage() {
  return (
    <AdminFrame title='گزارش‌های مالی'>
      <PageHeading
        eyebrow='گزارش ارجاعی'
        title='عملکرد مالی پلتفرم'
        description='روک‌تین درآمد قطعی فروشگاه‌ها را ثبت نمی‌کند؛ این صفحه فقط شاخص‌های قابل مشاهده را نشان می‌دهد.'
        action={
          <button
            type='button'
            onClick={() => notifySoon('دریافت گزارش')}
            className='inline-flex items-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
          >
            دریافت گزارش
          </button>
        }
      />

      <div className='rounded-lg border border-input bg-background p-8 text-center'>
        <CircleDollarSign className='mx-auto size-10 text-[#a52f47] mb-3' />
        <h3 className='text-lg font-bold text-foreground'>داده مالی مستقیم موجود نیست</h3>
        <p className='text-xs text-muted-foreground mt-2 max-w-[520px] mx-auto leading-relaxed'>
          فروش و درآمد نهایی داخل سیستم فروشگاه‌ها انجام می‌شود. برای تحلیل مالی، گزارش کلیک خروجی،
          ارجاع و کمپین‌ها را بررسی کنید.
        </p>

        <div className='grid gap-4 mt-6 sm:grid-cols-3 justify-center max-w-[780px] mx-auto'>
          {FIGURES.map(item => (
            <div
              key={item.label}
              className='flex flex-col'
            >
              <span className='text-xs text-muted-foreground'>{item.label}</span>
              <b className='mt-1 text-lg font-bold'>{item.value}</b>
            </div>
          ))}
        </div>
      </div>
    </AdminFrame>
  )
}
