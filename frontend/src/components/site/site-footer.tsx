import Link from 'next/link'

export function SiteFooter() {
  const year = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(
    new Date()
  )

  return (
    <footer className='site-footer'>
      <div className='container grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]'>
        <div>
          <div className='footer-brand'>
            <span className='brand-mark'>ر</span>
            <span>روک‌تین</span>
          </div>
          <p>روک‌تین، راه ساده‌تر برای مقایسه قیمت و انتخاب بهترین فروشگاه.</p>
        </div>
        <div>
          <b>دسترسی سریع</b>
          <nav
            className='footer-links'
            aria-label='دسترسی سریع'
          >
            <Link href='/search'>جستجوی محصولات</Link>
            <Link href='/shops'>فروشگاه‌های برتر</Link>
          </nav>
        </div>
        <div>
          <b>فروشندگان</b>
          <nav
            className='footer-links'
            aria-label='فروشندگان'
          >
            <Link href='/register-shop'>ثبت فروشگاه</Link>
            <Link href='/seller/dashboard'>داشبورد فروشنده</Link>
          </nav>
        </div>
        <div>
          <b>راهنما</b>
          <nav
            className='footer-links'
            aria-label='راهنما'
          >
            <Link href='/about'>درباره روک‌تین</Link>
            <Link href='/contact'>تماس با ما</Link>
            <Link href='/terms'>قوانین و حریم خصوصی</Link>
          </nav>
        </div>
      </div>
      <div className='container footer-bottom'>
        © {year} روک‌تین · مقایسه کن، هوشمندانه انتخاب کن
      </div>
    </footer>
  )
}
