'use client'

import { CircleDollarSign } from 'lucide-react'
import { AdminFrame } from '@/components/admin/layout'
import { CARD } from '@/components/admin/overview/theme'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { cn } from '@/lib/utils'
import { notifySoon } from '@/lib/notify'

const FIGURES = [
  { label: 'کلیک خروجی', value: '۱٬۲۸۴٬۶۶۰' },
  { label: 'ارجاع موفق', value: '۸۶٬۹۱۰' },
  { label: 'کمپین فعال', value: '۱۲' },
]

export function FinancialReportPage() {
  return (
    <AdminFrame title='گزارش‌های مالی'>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='گزارش ارجاعی'
          title='عملکرد مالی پلتفرم'
          description='روک‌تین درآمد قطعی فروشگاه‌ها را ثبت نمی‌کند؛ این صفحه فقط شاخص‌های قابل مشاهده را نشان می‌دهد.'
          action={
            <button
              type='button'
              onClick={() => notifySoon('دریافت گزارش')}
              className='inline-flex items-center gap-2 rounded-xl border border-[#eadfdb] bg-white px-4 py-2.5 text-sm font-medium text-[#241d20] transition-colors hover:bg-[#faf6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a52f47]/30'
            >
              دریافت گزارش
            </button>
          }
        />

        <div className={cn(CARD, 'p-8 text-center')}>
          <CircleDollarSign className='mx-auto mb-3 size-10 text-[#a52f47]' />
          <h3 className='text-lg font-bold text-[#241d20]'>داده مالی مستقیم موجود نیست</h3>
          <p className='mx-auto mt-2 max-w-[520px] text-xs leading-relaxed text-[#6b6065]'>
            فروش و درآمد نهایی داخل سیستم فروشگاه‌ها انجام می‌شود. برای تحلیل مالی، گزارش کلیک
            خروجی، ارجاع و کمپین‌ها را بررسی کنید.
          </p>

          <div className='mx-auto mt-6 grid max-w-[780px] justify-center gap-4 sm:grid-cols-3'>
            {FIGURES.map(item => (
              <div
                key={item.label}
                className='flex flex-col rounded-xl border border-[#eadfdb] bg-[#faf6f4]/50 p-4'
              >
                <span className='text-xs text-[#6b6065]'>{item.label}</span>
                <b className='mt-1 text-lg font-bold tabular-nums text-[#241d20]'>{item.value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminFrame>
  )
}
