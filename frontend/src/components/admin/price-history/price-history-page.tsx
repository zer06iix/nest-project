import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { StatTile } from '@/components/admin/shared/stat-tile'
import { PriceChangesTable } from './price-changes-table'

const TILES = [
  { label: 'تغییرات امروز', value: '۲٬۴۸۰', hint: '+۱۸٪' },
  { label: 'کاهش قیمت', value: '۱٬۱۲۰', hint: '+۲۲٪' },
  { label: 'افزایش قیمت', value: '۸۴۰', hint: '+۹٪' },
  { label: 'نیازمند بررسی', value: '۵۲۰', hint: 'ارجاعی', hintClassName: 'text-muted-foreground' },
]

export function PriceHistoryPage() {
  return (
    <AdminFrame title='تاریخچه قیمت'>
      <PageHeading
        eyebrow='پایش بازار'
        title='تغییرات قیمت'
        description='رصد تغییرات قیمت و اختلاف پیشنهادها در فروشگاه‌های متصل.'
        action={
          <select className='block rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring'>
            <option>۲۴ ساعت گذشته</option>
            <option>۷ روز گذشته</option>
            <option>۳۰ روز گذشته</option>
          </select>
        }
      />

      <div className='grid gap-4 mb-6 sm:grid-cols-2 lg:grid-cols-4'>
        {TILES.map(tile => (
          <StatTile
            key={tile.label}
            {...tile}
          />
        ))}
      </div>

      <PriceChangesTable />
    </AdminFrame>
  )
}
