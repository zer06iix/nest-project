'use client'

import { ActionButton } from '@/components/ui/action-button'
import { CARD } from '@/components/admin/overview/theme'
import { cn } from '@/lib/utils'
import { notifySoon } from '@/lib/notify'

const ROWS = [
  ['Samsung Galaxy A56', 'دیجی‌کالا', '۲۵٬۱۰۰٬۰۰۰', '۲۴٬۵۰۰٬۰۰۰', '-۲.۴٪'],
  ['iPhone 15 Pro Max', 'تکنولایف', '۸۳٬۹۰۰٬۰۰۰', '۸۵٬۹۰۰٬۰۰۰', '+۲.۳٪'],
  ['MacBook Air M3', 'کالاتیک', '۶۸٬۲۰۰٬۰۰۰', '۶۶٬۵۰۰٬۰۰۰', '-۲.۵٪'],
  ['AirPods Pro 2', 'ایمالز', '۱۱٬۲۰۰٬۰۰۰', '۱۰٬۹۰۰٬۰۰۰', '-۲.۶٪'],
]

export function PriceChangesTable() {
  return (
    <div className={cn(CARD, 'overflow-hidden')}>
      <div className='flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <b className='block text-base font-bold text-ink'>آخرین تغییرات قیمت</b>
          <p className='mt-0.5 text-xs text-ink-soft'>هشدارهای بر اساس ثبت‌شده رفتار فروشگاه‌ها</p>
        </div>
        <ActionButton
          type='button'
          onClick={() => notifySoon('خروجی CSV')}
          variant='surface'
          size='md'
          className='inline-flex items-center gap-2 rounded-xl transition-colors'
        >
          خروجی CSV
        </ActionButton>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full border-collapse text-right text-sm'>
          <thead>
            <tr className='border-b border-line bg-canvas/70 text-xs font-semibold text-ink-sub'>
              <th className='whitespace-nowrap px-4 py-3.5'>محصول</th>
              <th className='whitespace-nowrap px-4 py-3.5'>فروشگاه</th>
              <th className='whitespace-nowrap px-4 py-3.5'>قیمت قبلی</th>
              <th className='whitespace-nowrap px-4 py-3.5'>قیمت جدید</th>
              <th className='whitespace-nowrap px-4 py-3.5'>تغییر</th>
              <th className='whitespace-nowrap px-4 py-3.5'>زمان</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-line/70'>
            {ROWS.map(r => (
              <tr
                key={`${r[0]}${r[1]}`}
                className='transition-colors hover:bg-canvas-light'
              >
                {r.map((x, i) => (
                  <td
                    key={x}
                    className={
                      i === 4
                        ? `whitespace-nowrap px-4 py-3.5 text-xs font-semibold ${
                            x.startsWith('-') ? 'text-brand' : 'text-success'
                          }`
                        : i === 0
                          ? 'whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-ink'
                          : 'whitespace-nowrap px-4 py-3.5 text-xs text-ink-sub'
                    }
                  >
                    {x}
                  </td>
                ))}
                <td className='whitespace-nowrap px-4 py-3.5 text-xs text-ink-muted'>
                  امروز، ۱۲:۴۰
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
