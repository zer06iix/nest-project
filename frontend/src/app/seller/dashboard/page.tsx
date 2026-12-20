'use client'
import Link from 'next/link'
import { useAuth } from '@/lib/auth'
import { notifySoon } from '@/lib/notify'
import { Header } from '@/components/marketplace'
import { AuthGuard } from '@/components/auth-guard'
import { BarChart3, Package, Store, Tag, type LucideIcon } from 'lucide-react'

const sellerCards: Array<[LucideIcon, string, string]> = [
  [Store, 'فروشگاه من', 'مدیریت اطلاعات'],
  [Package, 'محصولات', '۰ محصول فعال'],
  [Tag, 'قیمت‌ها', 'به‌روزرسانی پیشنهادها'],
  [BarChart3, 'آمار فروشگاه', 'مشاهده عملکرد'],
]

function DashboardContent() {
  const { user, application, refreshSession } = useAuth()
  if (!user) return null

  // Approved either through the application status or because the backend already promoted the role.
  const approved = application?.status === 'approved' || user.role === 'seller'

  if (!approved) {
    const message =
      application?.status === 'pending'
        ? 'درخواست فروشندگی شما در حال بررسی است. پس از تایید، امکانات مدیریت فروشگاه فعال می‌شود.'
        : application?.status === 'rejected'
          ? 'درخواست فروشندگی شما رد شده است. می‌توانید اطلاعات را اصلاح کنید و دوباره درخواست دهید.'
          : 'برای دسترسی به داشبورد ابتدا درخواست فروشندگی ثبت کنید.'

    return (
      <main className='container section'>
        <div className='register-card max-w-xl'>
          <p className='eyebrow'>دسترسی فروشنده</p>
          <h1 className='mt-2 text-2xl font-black'>داشبورد هنوز فعال نیست</h1>
          <p className='mt-4 leading-8 text-slate-500'>{message}</p>
          <div className='mt-5 flex flex-wrap gap-3'>
            {application?.status === 'pending' ? (
              <button
                type='button'
                className='primary-btn'
                onClick={() => void refreshSession()}
              >
                به‌روزرسانی وضعیت
              </button>
            ) : (
              <Link
                href='/seller/register'
                className='primary-btn'
              >
                {application?.status === 'rejected' ? 'ثبت درخواست جدید' : 'ثبت درخواست'}
              </Link>
            )}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className='container section'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <p className='eyebrow'>مدیریت فروشگاه</p>
          <h1 className='mt-2 text-3xl font-black'>داشبورد فروشنده</h1>
        </div>
        <Link
          href='/'
          className='secondary-btn'
        >
          مشاهده فروشگاه
        </Link>
      </div>
      <div className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {sellerCards.map(([Icon, title, text]) => (
          <div
            className='register-card'
            key={title as string}
          >
            <Icon className='text-primary' />
            <b className='mt-4 block'>{title as string}</b>
            <p className='mt-2 text-sm text-slate-500'>{text as string}</p>
            <button
              type='button'
              className='secondary-btn mt-4 w-full'
              onClick={() => notifySoon(title as string)}
            >
              مدیریت
            </button>
          </div>
        ))}
      </div>
      <div className='comparison-box mt-8 p-6'>
        <h2 className='text-lg font-black'>شروع کار با فروشگاه</h2>
        <p className='mt-3 leading-8 text-slate-500'>
          برای شروع، اطلاعات فروشگاه و اولین محصولات خود را اضافه کنید. این بخش پس از اتصال به پنل
          مدیریت واقعی تکمیل می‌شود.
        </p>
      </div>
    </main>
  )
}

export default function SellerDashboard() {
  return (
    <>
      <Header />
      <AuthGuard loadingFallback={<main className='container section'>در حال بارگذاری...</main>}>
        <DashboardContent />
      </AuthGuard>
    </>
  )
}
