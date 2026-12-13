'use client'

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
      <div className='flex flex-col gap-3 border-b border-[#eadfdb] px-5 py-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <b className='block text-base font-bold text-[#241d20]'>آخرین تغییرات قیمت</b>
          <p className='mt-0.5 text-xs text-[#6b6065]'>هشدارهای بر اساس ثبت‌شده رفتار فروشگاه‌ها</p>
        </div>
        <button
          type='button'
          onClick={() => notifySoon('خروجی CSV')}
          className='inline-flex items-center gap-2 rounded-xl border border-[#eadfdb] bg-white px-4 py-2 text-sm font-medium text-[#241d20] transition-colors hover:bg-[#faf6f4]'
        >
          خروجی CSV
        </button>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full border-collapse text-right text-sm'>
          <thead>
            <tr className='border-b border-[#eadfdb] bg-[#faf6f4]/70 text-xs font-semibold text-[#5f5559]'>
              <th className='whitespace-nowrap px-4 py-3.5'>محصول</th>
              <th className='whitespace-nowrap px-4 py-3.5'>فروشگاه</th>
              <th className='whitespace-nowrap px-4 py-3.5'>قیمت قبلی</th>
              <th className='whitespace-nowrap px-4 py-3.5'>قیمت جدید</th>
              <th className='whitespace-nowrap px-4 py-3.5'>تغییر</th>
              <th className='whitespace-nowrap px-4 py-3.5'>زمان</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-[#eadfdb]/70'>
            {ROWS.map(r => (
              <tr
                key={`${r[0]}${r[1]}`}
                className='transition-colors hover:bg-[#fffaf9]'
              >
                {r.map((x, i) => (
                  <td
                    key={x}
                    className={
                      i === 4
                        ? `whitespace-nowrap px-4 py-3.5 text-xs font-semibold ${
                            x.startsWith('-') ? 'text-[#a52f47]' : 'text-[#2f8f6b]'
                          }`
                        : i === 0
                          ? 'whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-[#241d20]'
                          : 'whitespace-nowrap px-4 py-3.5 text-xs text-[#5f5559]'
                    }
                  >
                    {x}
                  </td>
                ))}
                <td className='whitespace-nowrap px-4 py-3.5 text-xs text-[#7a6f74]'>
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
