'use client'

import { ActionButton } from '@/components/ui/action-button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Store, CheckCircle2, Clock } from 'lucide-react'
import { useState } from 'react'
import { isAdminConsoleRole } from '@rookteen/shared'
import { adminHrefForRole } from '@/lib/navigation'
import { useAuth } from '@/lib/auth'
import { notifySoon } from '@/lib/notify'

function safeNext(): string | null {
  if (typeof window === 'undefined') return null
  const next = new URLSearchParams(window.location.search).get('next')
  return next && next.startsWith('/') && !next.startsWith('//') ? next : null
}

export function AuthShell({
  title,
  eyebrow,
  children,
}: {
  title: string
  eyebrow: string
  children: React.ReactNode
}) {
  return (
    <main className='min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-10'>
      <div className='mx-auto max-w-md'>
        <Link
          href='/'
          className='mb-8 flex items-center justify-center gap-3 font-black'
        >
          <span className='brand-mark'>ر</span>
          <span>روک‌تین</span>
        </Link>
        <div className='register-card'>
          <p className='eyebrow'>{eyebrow}</p>
          <h1 className='mt-2 text-2xl font-black'>{title}</h1>
          {children}
        </div>
      </div>
    </main>
  )
}

export function SignupForm() {
  const { signup } = useAuth()
  const router = useRouter()
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [data, setData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirm: '',
    terms: false,
  })

  const update = (key: string, value: string | boolean) => setData({ ...data, [key]: value })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!data.fullName.trim() || !/^09\d{9}$/.test(data.phone)) {
      return setError('نام و شماره موبایل معتبر وارد کنید.')
    }

    if (data.password.length < 8) {
      return setError('رمز عبور باید حداقل ۸ کاراکتر باشد.')
    }

    if (data.password !== data.confirm) {
      return setError('تکرار رمز عبور صحیح نیست.')
    }

    if (!data.terms) {
      return setError('پذیرش قوانین برای ادامه الزامی است.')
    }

    setSubmitting(true)
    try {
      await signup({
        fullName: data.fullName.trim(),
        phone: data.phone,
        email: data.email.trim() || undefined,
        password: data.password,
      })
      router.push(safeNext() ?? '/account')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ثبت‌نام انجام نشد. لطفاً دوباره تلاش کنید.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell
      eyebrow='ایجاد حساب جدید'
      title='به روک‌تین خوش آمدید'
    >
      <form
        onSubmit={submit}
        className='mt-6 flex flex-col gap-4'
      >
        <label>
          نام و نام خانوادگی
          <input
            className='filter-input'
            value={data.fullName}
            onChange={e => update('fullName', e.target.value)}
            placeholder='مثلاً سارا محمدی'
          />
        </label>

        <label>
          شماره موبایل
          <input
            className='filter-input'
            dir='ltr'
            value={data.phone}
            onChange={e => update('phone', e.target.value)}
            placeholder='09123456789'
          />
        </label>

        <label>
          ایمیل <span className='text-xs text-slate-400'>(اختیاری)</span>
          <input
            className='filter-input'
            dir='ltr'
            value={data.email}
            onChange={e => update('email', e.target.value)}
            placeholder='you@example.com'
          />
        </label>

        <label>
          رمز عبور
          <div className='relative'>
            <input
              className='filter-input w-full pl-12'
              dir='ltr'
              type={show ? 'text' : 'password'}
              value={data.password}
              onChange={e => update('password', e.target.value)}
            />
            <button
              type='button'
              className='absolute left-3 top-2.5 text-slate-400'
              onClick={() => setShow(!show)}
              aria-label={show ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}
            >
              {show ? <EyeOff className='size-5' /> : <Eye className='size-5' />}
            </button>
          </div>
          {data.password && (
            <span className='mt-1 block text-xs text-slate-400'>
              قدرت رمز: {data.password.length < 8 ? 'ضعیف' : 'مناسب'}
            </span>
          )}
        </label>

        <label>
          تکرار رمز عبور
          <input
            className='filter-input'
            dir='ltr'
            type='password'
            value={data.confirm}
            onChange={e => update('confirm', e.target.value)}
          />
        </label>

        <label className='check-row'>
          <input
            type='checkbox'
            checked={data.terms}
            onChange={e => update('terms', e.target.checked)}
          />{' '}
          قوانین و حریم خصوصی روک‌تین را می‌پذیرم.
        </label>

        {error && (
          <p
            role='alert'
            className='text-sm text-red-600'
          >
            {error}
          </p>
        )}

        <ActionButton
          variant='primary'
          type='submit'
          disabled={submitting}
        >
          {submitting ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
        </ActionButton>

        <p className='text-center text-sm text-slate-500'>
          حساب دارید؟{' '}
          <Link
            className='font-bold text-primary'
            href='/login'
          >
            وارد شوید
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}

export function LoginForm() {
  const { login } = useAuth()
  const router = useRouter()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const isDemoLoginAttempt = !identifier.trim() && !password.trim()

    if (!isDemoLoginAttempt && (!identifier.trim() || !password.trim())) {
      return setError('نام کاربری و رمز عبور را وارد کنید.')
    }

    const submittedPassword = password.trim() ? password : ''

    setSubmitting(true)
    try {
      const { user: authenticatedUser, isSeller } = await login(
        identifier.trim(),
        submittedPassword
      )
      const next = safeNext()

      if (isAdminConsoleRole(authenticatedUser.role)) {
        const roleHome = adminHrefForRole(authenticatedUser.role)
        router.push(next?.startsWith(roleHome) ? next : roleHome)
      } else if (isSeller) {
        router.push(next ?? '/seller/dashboard')
      } else {
        router.push(next && !next.startsWith('/admin') ? next : '/account')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ورود ناموفق بود.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell
      eyebrow='ورود به حساب'
      title='دوباره خوش آمدید'
    >
      <form
        onSubmit={submit}
        className='mt-6 flex flex-col gap-4'
      >
        <label>
          موبایل یا ایمیل
          <input
            className='filter-input'
            dir='ltr'
            value={identifier}
            onChange={e => setIdentifier(e.target.value)}
          />
        </label>

        <label>
          رمز عبور
          <input
            className='filter-input'
            dir='ltr'
            type='password'
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </label>

        <div className='flex items-center justify-between text-sm'>
          <label className='check-row'>
            <input type='checkbox' /> مرا به خاطر بسپار
          </label>
          <button
            type='button'
            className='text-primary'
            onClick={() => notifySoon('بازیابی رمز عبور')}
          >
            فراموشی رمز عبور
          </button>
        </div>

        {error && (
          <p
            role='alert'
            className='text-sm text-red-600'
          >
            {error}
          </p>
        )}

        <ActionButton
          variant='primary'
          type='submit'
          disabled={submitting}
        >
          {submitting ? 'در حال ورود...' : 'ورود'}
        </ActionButton>

        <p className='text-center text-sm text-slate-500'>
          حساب ندارید؟{' '}
          <Link
            className='font-bold text-primary'
            href='/signup'
          >
            ثبت‌نام کنید
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}

export function SellerRegisterForm() {
  const { user, application, isSeller, loading, createSellerApplication, refreshSession } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [checking, setChecking] = useState(false)

  const [data, setData] = useState({
    shopName: '',
    websiteUrl: '',
    contactPhone: '',
    category: 'کالای دیجیتال',
    productCount: '',
    description: '',
  })

  if (loading) {
    return (
      <AuthShell
        eyebrow='ثبت درخواست فروشندگی'
        title='در حال بارگذاری...'
      >
        <p className='mt-6 text-sm text-slate-500'>لطفاً چند لحظه صبر کنید.</p>
      </AuthShell>
    )
  }

  if (!user) {
    return (
      <AuthShell
        eyebrow='ثبت درخواست فروشندگی'
        title='ابتدا وارد حساب شوید'
      >
        <div className='mt-6 flex flex-col gap-4'>
          <p className='leading-8 text-slate-500'>
            برای ثبت فروشگاه باید ابتدا یک حساب کاربری داشته باشید.
          </p>
          <Link
            href='/login?next=/seller/register'
            className='primary-btn'
          >
            ورود به حساب
          </Link>
        </div>
      </AuthShell>
    )
  }

  if (application?.status === 'approved' || isSeller) {
    return (
      <AuthShell
        eyebrow='درخواست فروشندگی'
        title='درخواست شما تأیید شده است'
      >
        <div className='success-state'>
          <CheckCircle2 className='success-icon' />
          <p className='font-bold'>اکنون می‌توانید فروشگاه خود را مدیریت کنید</p>
          <Link
            href='/seller/dashboard'
            className='primary-btn'
          >
            رفتن به داشبورد فروشنده
          </Link>
        </div>
      </AuthShell>
    )
  }

  if (application?.status === 'pending') {
    return (
      <AuthShell
        eyebrow='درخواست فروشندگی'
        title='درخواست شما ثبت شد'
      >
        <div className='success-state'>
          <Clock className='success-icon' />
          <p className='font-bold'>درخواست فروشندگی شما در حال بررسی است</p>
          <p className='text-sm leading-7 text-slate-500'>
            پس از بررسی اطلاعات، نتیجه در حساب کاربری شما نمایش داده می‌شود.
          </p>
          <ActionButton
            type='button'
            variant='secondary'
            disabled={checking}
            onClick={async () => {
              setChecking(true)
              await refreshSession()
              setChecking(false)
            }}
          >
            {checking ? 'در حال بررسی...' : 'به‌روزرسانی وضعیت'}
          </ActionButton>
          <Link
            href='/account'
            className='primary-btn'
          >
            مشاهده حساب کاربری
          </Link>
        </div>
      </AuthShell>
    )
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitting(true)
    try {
      await createSellerApplication(data)
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'ثبت درخواست فروشنده انجام نشد. لطفاً دوباره تلاش کنید.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell
      eyebrow='ساخت فروشگاه'
      title='فروشنده شوید'
    >
      <form
        onSubmit={submit}
        className='mt-6 flex flex-col gap-4'
      >
        {application?.status === 'rejected' && (
          <p className='rounded-lg border border-red-200 bg-red-50 p-3 text-sm leading-7 text-red-700'>
            درخواست قبلی شما رد شده است. می‌توانید اطلاعات را اصلاح کنید و دوباره درخواست دهید.
          </p>
        )}

        <label>
          نام فروشگاه
          <input
            className='filter-input'
            required
            value={data.shopName}
            onChange={e => setData({ ...data, shopName: e.target.value })}
          />
        </label>

        <label>
          آدرس سایت
          <input
            className='filter-input'
            dir='ltr'
            value={data.websiteUrl}
            onChange={e => setData({ ...data, websiteUrl: e.target.value })}
          />
        </label>

        <label>
          شماره تماس
          <input
            className='filter-input'
            required
            dir='ltr'
            value={data.contactPhone}
            onChange={e => setData({ ...data, contactPhone: e.target.value })}
          />
        </label>

        <label>
          دسته‌بندی
          <select
            className='filter-input'
            value={data.category}
            onChange={e => setData({ ...data, category: e.target.value })}
          >
            <option>کالای دیجیتال</option>
            <option>پوشاک</option>
            <option>خانه و آشپزخانه</option>
            <option>آرایشی و بهداشتی</option>
          </select>
        </label>

        <label>
          تعداد تقریبی محصولات
          <input
            className='filter-input'
            required
            value={data.productCount}
            onChange={e => setData({ ...data, productCount: e.target.value })}
          />
        </label>

        <label>
          درباره فروشگاه
          <textarea
            className='filter-input min-h-28 py-3'
            required
            value={data.description}
            onChange={e => setData({ ...data, description: e.target.value })}
          />
        </label>

        {submitError && (
          <p
            role='alert'
            className='text-sm text-red-600'
          >
            {submitError}
          </p>
        )}

        <ActionButton
          variant='primary'
          type='submit'
          disabled={submitting}
        >
          {submitting ? (
            'در حال ثبت...'
          ) : (
            <>
              <Store className='size-4' /> ارسال درخواست
            </>
          )}
        </ActionButton>
      </form>
    </AuthShell>
  )
}
