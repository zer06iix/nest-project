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
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='پایش بازار'
          title='تغییرات قیمت'
          description='رصد تغییرات قیمت و اختلاف پیشنهادها در فروشگاه‌های متصل.'
          action={
            <select className='block h-10 rounded-xl border border-[#eadfdb] bg-white px-3 text-sm text-[#241d20] outline-none focus:border-[#a52f47] focus:ring-1 focus:ring-[#a52f47]/30'>
              <option>۲۴ ساعت گذشته</option>
              <option>۷ روز گذشته</option>
              <option>۳۰ روز گذشته</option>
            </select>
          }
        />

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {TILES.map(tile => (
            <StatTile
              key={tile.label}
              {...tile}
            />
          ))}
        </div>

        <PriceChangesTable />
      </div>
    </AdminFrame>
  )
}
