'use client'

import { ActionButton } from '@/components/ui/action-button'
import { useState } from 'react'
import { Check, Store } from 'lucide-react'
import { Header } from '@/components/marketplace'
import { useAuth } from '@/lib/auth'

export default function RegisterShop() {
  const { user, createSellerApplication } = useAuth()
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const [data, setData] = useState({
    shopName: '',
    websiteUrl: '',
    contactPhone: '',
    category: 'کالای دیجیتال',
    productCount: '',
    description: '',
  })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')

    if (!user) {
      return setSubmitError('برای ثبت درخواست باید ابتدا وارد حساب کاربری شوید.')
    }

    setSubmitting(true)
    try {
      await createSellerApplication({
        shopName: data.shopName,
        websiteUrl: data.websiteUrl,
        contactPhone: data.contactPhone,
        category: data.category,
        productCount: data.productCount,
        description: data.description,
      })
      setSent(true)
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'ثبت درخواست همکاری انجام نشد. لطفاً دوباره تلاش کنید.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Header />
      <main className='container section'>
        <div className='register-layout'>
          <div>
            <p className='eyebrow'>شروع یک همکاری تازه</p>
            <h1>فروشگاهت رو به هزاران خریدار معرفی کن</h1>
            <p className='mt-5 leading-8 text-slate-500'>
              محصولاتت رو ثبت کن، در معرض دید مشتریان قرار بگیر و فروشگاهت رو به شبکه فروشندگان ما
              اضافه کن.
            </p>
            <div className='mt-8 flex flex-col gap-4'>
              {[
                'دیده‌شدن در کنار فروشگاه‌های معتبر',
                'دسترسی به مشتریان آماده خرید',
                'داشبورد ساده برای مدیریت محصولات',
              ].map(t => (
                <div
                  className='flex items-center gap-3 font-bold'
                  key={t}
                >
                  <span className='check'>
                    <Check className='size-4' />
                  </span>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className='register-card'>
            {sent ? (
              <div className='success-state'>
                <span className='success-icon'>
                  <Check />
                </span>
                <h2>درخواست شما ثبت شد</h2>
                <p>کارشناسان روک‌تین به‌زودی با شما تماس می‌گیرند.</p>
                <ActionButton
                  onClick={() => setSent(false)}
                  variant='secondary'
                >
                  ثبت درخواست جدید
                </ActionButton>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className='form-icon'>
                  <Store />
                </div>
                <h2>اطلاعات فروشگاه</h2>
                <p className='mb-6 text-sm text-slate-500'>
                  فرم زیر را تکمیل کنید تا با شما تماس بگیریم.
                </p>
                {submitError && <p className='mb-3 text-sm text-red-600'>{submitError}</p>}
                {!user && (
                  <div className='mb-4 p-3 rounded-lg border border-amber-200 bg-amber-50 text-amber-800 text-sm'>
                    برای ثبت درخواست، ابتدا وارد حساب خود شوید.
                  </div>
                )}
                <label>
                  نام فروشگاه
                  <input
                    required
                    disabled={!user}
                    value={data.shopName}
                    onChange={e => setData({ ...data, shopName: e.target.value })}
                    placeholder='مثلاً فروشگاه دیجیتال من'
                  />
                </label>
                <label>
                  آدرس وب‌سایت
                  <input
                    required
                    type='url'
                    disabled={!user}
                    value={data.websiteUrl}
                    onChange={e => setData({ ...data, websiteUrl: e.target.value })}
                    placeholder='https://example.com'
                  />
                </label>
                <label>
                  شماره موبایل
                  <input
                    required
                    disabled={!user}
                    pattern='09[0-9]{9}'
                    value={data.contactPhone}
                    onChange={e => setData({ ...data, contactPhone: e.target.value })}
                    placeholder='۰۹۱۲۳۴۵۶۷۸۹'
                  />
                </label>
                <div className='grid gap-3 sm:grid-cols-2'>
                  <label>
                    تعداد محصولات
                    <input
                      required
                      type='number'
                      disabled={!user}
                      value={data.productCount}
                      onChange={e => setData({ ...data, productCount: e.target.value })}
                      placeholder='مثلاً ۱۰۰'
                    />
                  </label>
                  <label>
                    دسته‌بندی فعالیت
                    <select
                      required
                      disabled={!user}
                      value={data.category}
                      onChange={e => setData({ ...data, category: e.target.value })}
                    >
                      <option>کالای دیجیتال</option>
                      <option>پوشاک</option>
                      <option>خانه و آشپزخانه</option>
                    </select>
                  </label>
                </div>
                <label>
                  درباره فروشگاه
                  <textarea
                    required
                    disabled={!user}
                    value={data.description}
                    onChange={e => setData({ ...data, description: e.target.value })}
                    placeholder='توضیحات کوتاه در مورد فروشگاه و محصولات شما'
                  />
                </label>
                <ActionButton
                  variant='primary'
                  className='mt-2 w-full'
                  type='submit'
                  disabled={submitting || !user}
                >
                  {submitting ? 'در حال ثبت...' : 'ارسال درخواست همکاری'}
                </ActionButton>
              </form>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
