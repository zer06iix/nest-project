import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const STEPS = [
  ['۲۸۴٬۶۰۰', 'جستجو', '#5975e8'],
  ['۱۹۸٬۴۲۰', 'مشاهده محصول', '#9d68e9'],
  ['۸۶٬۹۱۰', 'مقایسه پیشنهادها', '#e99a59'],
  ['۴۲٬۸۸۰', 'کلیک خروجی', '#36a47b'],
]

export function PurchaseFunnelCard() {
  return (
    <Card className='flex flex-col lg:col-span-2'>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <div>
          <CardTitle className='text-sm font-medium'>قیف نیت خرید</CardTitle>
          <CardDescription className='text-xs'>
            از جستجو تا کلیک خروجی؛ بدون ادعای فروش قطعی
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className='pt-0'>
        <div className='flex items-center justify-between gap-4 lg:flex-1'>
          {STEPS.map(([value, label, color]) => (
            <div
              key={label}
              className='flex-1 flex flex-col items-center gap-2 rounded-lg px-4 py-3'
              style={{ backgroundColor: `${color}15`, color }}
            >
              <b className='text-lg font-bold'>{value}</b>
              <span className='text-xs'>{label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
