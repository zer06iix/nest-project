'use client'
import { ActionButton } from '@/components/ui/action-button'
import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth'
import { notifySoon } from '@/lib/notify'
import { Header } from '@/components/marketplace'
import { AuthGuard } from '@/components/auth-guard'

function SellerStatusCard() {
  const { application, isSeller, refreshSession } = useAuth()
  const [checking, setChecking] = useState(false)

  const approved = isSeller || application?.status === 'approved'

  return (
    <div className='register-card'>
      <b>فروشندگی</b>

      {approved ? (
        <>
          <p className='mt-4 text-sm leading-8 text-emerald-700'>
            درخواست فروشندگی شما تأیید شده است.
          </p>
          <Link
            href='/seller/dashboard'
            className='primary-btn mt-4'
          >
            داشبورد فروشنده
          </Link>
        </>
      ) : application?.status === 'pending' ? (
        <>
          <p className='mt-4 text-sm leading-8 text-amber-700'>
            درخواست فروشندگی شما در حال بررسی است.
          </p>
          <ActionButton
            type='button'
            variant='secondary'
            className='mt-4'
            disabled={checking}
            onClick={async () => {
              setChecking(true)
              await refreshSession()
              setChecking(false)
            }}
          >
            {checking ? 'در حال بررسی...' : 'بروزرسانی اطلاعات'}
          </ActionButton>
        </>
      ) : application?.status === 'rejected' ? (
        <>
          <p className='mt-4 text-sm leading-8 text-red-700'>
            درخواست فروشندگی شما رد شده است. می‌توانید دوباره درخواست دهید.
          </p>
          <Link
            href='/seller/register'
            className='primary-btn mt-4'
          >
            ثبت درخواست جدید
          </Link>
        </>
      ) : (
        <>
          <p className='mt-4 text-sm leading-8 text-slate-500'>
            فروشگاه خود را به روک‌تین اضافه کنید.
          </p>
          <Link
            href='/seller/register'
            className='primary-btn mt-4'
          >
            ثبت درخواست فروشندگی
          </Link>
        </>
      )}
    </div>
  )
}

function AccountContent() {
  const { user } = useAuth()
  if (!user) return null

  return (
    <main className='container section'>
      <p className='eyebrow'>حساب کاربری</p>
      <h1 className='mt-2 text-3xl font-black'>سلام، {user.fullName}</h1>
      <div className='mt-8 grid gap-4 md:grid-cols-3'>
        <div className='register-card'>
          <b>اطلاعات شخصی</b>
          <p className='mt-4 text-sm leading-8 text-slate-500'>
            شماره موبایل: {user.phone}
            <br />
            ایمیل: {user.email || 'ثبت نشده'}
          </p>
          <ActionButton
            type='button'
            variant='secondary'
            className='mt-4'
            onClick={() => notifySoon('ویرایش اطلاعات')}
          >
            ویرایش اطلاعات
          </ActionButton>
        </div>
        <div className='register-card'>
          <b>امنیت حساب</b>
          <p className='mt-4 text-sm leading-8 text-slate-500'>
            رمز عبور خود را مدیریت کنید و حساب امن‌تری داشته باشید.
          </p>
          <ActionButton
            type='button'
            variant='secondary'
            className='mt-4'
            onClick={() => notifySoon('تغییر رمز عبور')}
          >
            تغییر رمز عبور
          </ActionButton>
        </div>
        <SellerStatusCard />
      </div>
    </main>
  )
}

export default function AccountPage() {
  return (
    <>
      <Header />
      <AuthGuard loadingFallback={<main className='container section'>در حال بارگذاری...</main>}>
        <AccountContent />
      </AuthGuard>
    </>
  )
}
