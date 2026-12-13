import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CARD } from '@/components/admin/overview/theme'

const OPTIONS = [
  'اعلان درخواست فروشگاه جدید',
  'اعلان تغییرات قیمت شدید',
  'ورود دومرحله‌ای مدیران',
  'ثبت همه فعالیت‌های مدیریتی',
]

export function SecuritySettingsCard() {
  return (
    <Card className={CARD}>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <div>
          <CardTitle className='text-base font-bold text-[#241d20]'>اعلان‌ها و امنیت</CardTitle>
          <CardDescription className='text-[13px] text-[#6b6065]'>
            کنترل رویدادهای حساس
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className='pt-0'>
        <div className='space-y-0'>
          {OPTIONS.map((label, i) => (
            <label
              key={label}
              className='flex items-center justify-between border-b border-border py-3 last:border-0 text-right'
            >
              <div className='flex flex-col gap-0.5'>
                <span className='text-xs font-medium text-foreground'>{label}</span>
                <small className='text-xs text-muted-foreground'>
                  {i < 2 ? 'ارسال برای مدیران مربوطه' : 'توصیه‌شده برای امنیت'}
                </small>
              </div>
              <input
                type='checkbox'
                defaultChecked
                className='size-4 rounded border-border text-primary focus:ring-primary'
              />
            </label>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
