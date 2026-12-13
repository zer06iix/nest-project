import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CARD } from '@/components/admin/overview/theme'
import { cn } from '@/lib/utils'

const STEPS = [
  ['۲۸۴٬۶۰۰', 'جستجو', '#5975e8'],
  ['۱۹۸٬۴۲۰', 'مشاهده محصول', '#9d68e9'],
  ['۸۶٬۹۱۰', 'مقایسه پیشنهادها', '#e99a59'],
  ['۴۲٬۸۸۰', 'کلیک خروجی', '#36a47b'],
]

export function PurchaseFunnelCard() {
  return (
    <Card className={cn(CARD, 'flex flex-col')}>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <div>
          <CardTitle className='text-base font-bold text-[#241d20]'>قیف نیت خرید</CardTitle>
          <CardDescription className='text-[13px] text-[#6b6065]'>
            از جستجو تا کلیک خروجی؛ بدون ادعای فروش قطعی
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className='pt-2'>
        <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
          {STEPS.map(([value, label, color]) => (
            <div
              key={label}
              className='flex flex-col items-center gap-1.5 rounded-xl px-4 py-4'
              style={{ backgroundColor: `${color}15`, color }}
            >
              <b className='text-lg font-extrabold tabular-nums'>{value}</b>
              <span className='text-xs font-medium'>{label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
