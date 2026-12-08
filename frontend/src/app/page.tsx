import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { products, shops } from '@/lib/mock-data'
import {
  CategoryGrid,
  HeroCompare,
  ProductCard,
  Header,
  SectionHeading,
  ShopCard,
  StatsBar,
  TrustBadges,
} from '@/components/marketplace'
import { SiteFooter } from '@/components/site/site-footer'

export default function Home() {
  const heroProduct = products[0]

  return (
    <>
      <Header />
      <main>
        <section className='hero'>
          <div className='container grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]'>
            <div>
              <p className='eyebrow'>بازار آنلاین ایران</p>
              <h1>
                فروشگاهی به وسعت <span>ایران</span>
              </h1>
              <p className='hero-lede'>هزاران محصول، صدها فروشگاه، بهترین قیمت در یک جا</p>
              <p className='hero-copy'>
                محصول مورد نظرت رو پیدا کن، قیمت فروشگاه‌های مختلف رو مقایسه کن و با اطمینان بهترین
                انتخاب رو داشته باش.
              </p>
              <div className='flex flex-wrap gap-3'>
                <Link
                  href='/search'
                  className='hero-btn'
                >
                  شروع جستجوی محصولات <ArrowLeft className='size-4' />
                </Link>
                <Link
                  href='/register-shop'
                  className='hero-btn secondary'
                >
                  ثبت فروشگاه
                </Link>
              </div>
            </div>
            <div className='hero-visual'>
              {heroProduct && <HeroCompare product={heroProduct} />}
            </div>
          </div>
        </section>
        <div className='container relative z-10 -mt-10'>
          <StatsBar />
        </div>
        <section className='container section'>
          <SectionHeading
            eyebrow='پیدا کن، مقایسه کن'
            title='دسته‌بندی‌های محبوب'
          />
          <CategoryGrid />
        </section>
        <section className='section bg-slate-50'>
          <div className='container'>
            <SectionHeading
              eyebrow='منتخب کاربران'
              title='محصولات پرطرفدار'
              href='/search?sort=popular'
            />
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {products.slice(0, 4).map(p => (
                <ProductCard
                  product={p}
                  key={p.id}
                />
              ))}
            </div>
          </div>
        </section>
        <section className='container section'>
          <SectionHeading
            eyebrow='اعتماد، انتخاب، خرید'
            title='چرا روک‌تین؟'
          />
          <TrustBadges />
        </section>
        <section className='container section !pt-0'>
          <div className='app-banner'>
            <div>
              <p className='eyebrow'>تجربه بهتر در موبایل</p>
              <h2>همیشه بهترین قیمت‌ها رو پیدا کن!</h2>
              <p>
                سایت روک‌تین روی گوشی هم سریع و راحت کار می‌کند؛ هر جا هستی جستجو کن و قیمت
                فروشگاه‌ها را مقایسه کن.
              </p>
              <Link
                href='/search'
                className='hero-btn'
              >
                شروع جستجو <ArrowLeft className='size-4' />
              </Link>
            </div>
            <div
              className='phone-mock'
              aria-hidden='true'
            >
              <div className='pm-search' />
              {[0, 1, 2].map(i => (
                <div
                  className='pm-row'
                  key={i}
                >
                  <span className='pm-thumb' />
                  <span className='pm-lines'>
                    <i />
                    <i />
                  </span>
                </div>
              ))}
            </div>
            <Sparkles className='app-sparkle' />
          </div>
        </section>
        <section
          id='top-shops'
          className='section bg-slate-50'
        >
          <div className='container'>
            <SectionHeading
              eyebrow='فروشنده‌های منتخب'
              title='فروشگاه‌های برتر'
              href='/shops'
            />
            <div className='shop-grid'>
              {shops.slice(0, 6).map(s => (
                <ShopCard
                  shopId={s.id}
                  key={s.id}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
