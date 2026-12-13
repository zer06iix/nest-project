import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CARD } from '@/components/admin/overview/theme'

const ROWS = [
  { name: 'iPhone 15 Pro Max', gap: 18, width: 80 },
  { name: 'Galaxy A56', gap: 12, width: 62 },
  { name: 'MacBook Air M3', gap: 9, width: 48 },
  { name: 'AirPods Pro 2', gap: 7, width: 36 },
]

export function PriceGapCard() {
  return (
    <Card className={CARD}>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <div>
          <CardTitle className='text-base font-bold text-[#241d20]'>
            محصولات با بیشترین اختلاف قیمت
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className='pt-0'>
        <div className='space-y-4'>
          {ROWS.map(row => (
            <div
              key={row.name}
              className='space-y-2'
            >
              <div className='flex items-center justify-between'>
                <span className='text-sm'>{row.name}</span>
                <b className='text-sm font-bold text-[#a52f47]'>{row.gap}٪</b>
              </div>
              <div className='h-2 w-full rounded-full bg-muted overflow-hidden'>
                <div
                  className='h-full bg-[#a52f47]'
                  style={{ width: `${row.width}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
