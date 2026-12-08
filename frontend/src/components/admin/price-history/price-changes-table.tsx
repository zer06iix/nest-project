'use client'

import { notifySoon } from '@/lib/notify'

const ROWS = [
  ['Samsung Galaxy A56', 'دیجی‌کالا', '۲۵٬۱۰۰٬۰۰۰', '۲۴٬۵۰۰٬۰۰۰', '-۲.۴٪'],
  ['iPhone 15 Pro Max', 'تکنولایف', '۸۳٬۹۰۰٬۰۰۰', '۸۵٬۹۰۰٬۰۰۰', '+۲.۳٪'],
  ['MacBook Air M3', 'کالاتیک', '۶۸٬۲۰۰٬۰۰۰', '۶۶٬۵۰۰٬۰۰۰', '-۲.۵٪'],
  ['AirPods Pro 2', 'ایمالز', '۱۱٬۲۰۰٬۰۰۰', '۱۰٬۹۰۰٬۰۰۰', '-۲.۶٪'],
]

export function PriceChangesTable() {
  return (
    <div className='rounded-lg border border-input bg-background'>
      <div className='border-b border-border px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
        <div>
          <b className='text-sm text-foreground block'>آخرین تغییرات قیمت</b>
          <p className='text-xs text-muted-foreground'>هشدارهای بر اساس ثبت‌شده رفتار فروشگاه‌ها</p>
        </div>
        <button
          type='button'
          onClick={() => notifySoon('خروجی CSV')}
          className='inline-flex items-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent'
        >
          خروجی CSV
        </button>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full text-left caption-bottom small'>
          <thead>
            <tr>
              <th className='h-11'>محصول</th>
              <th className='h-11'>فروشگاه</th>
              <th className='h-11'>قیمت قبلی</th>
              <th className='h-11'>قیمت جدید</th>
              <th className='h-11'>تغییر</th>
              <th className='h-11'>زمان</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(r => (
              <tr
                key={`${r[0]}${r[1]}`}
                className='border-b border-border last:border-0'
              >
                {r.map((x, i) => (
                  <td
                    key={x}
                    className={
                      i === 4
                        ? `text-xs ${x.startsWith('-') ? 'text-red-600' : 'text-green-600'} font-semibold`
                        : 'text-xs text-muted-foreground'
                    }
                  >
                    {x}
                  </td>
                ))}
                <td className='text-xs text-muted-foreground'>امروز، ۱۲:۴۰</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
