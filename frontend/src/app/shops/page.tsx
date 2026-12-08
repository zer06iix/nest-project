import { Header, SectionHeading, ShopCard } from '@/components/marketplace'
import { SiteFooter } from '@/components/site/site-footer'
import { shops } from '@/lib/mock-data'

export default function ShopsPage() {
  return (
    <>
      <Header />
      <main className='container section'>
        <SectionHeading
          eyebrow='فروشنده‌های منتخب'
          title='فروشگاه‌های برتر'
        />
        <div className='shop-grid'>
          {shops.map(s => (
            <ShopCard
              shopId={s.id}
              key={s.id}
            />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
