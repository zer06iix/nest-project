import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ActionButton } from '@/components/ui/action-button'
import { CARD } from '@/components/admin/overview/theme'
import type { Setting } from '@/lib/admin-api'

export function GeneralSettingsCard({
  settings,
  loading,
  onSave,
}: {
  settings: Setting[]
  loading: boolean
  onSave: () => void
}) {
  return (
    <Card className={CARD}>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <div>
          <CardTitle className='text-base font-bold text-ink'>تنظیمات عمومی</CardTitle>
          <CardDescription className='text-[13px] text-ink-soft'>
            اطلاعات نمایش‌داده‌شده در سایت
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className='pt-0'>
        {loading ? (
          <div className='text-muted-foreground text-sm'>در حال بارگذاری...</div>
        ) : (
          <div className='space-y-3'>
            {settings.map(setting => (
              <div
                key={setting.id}
                className='flex flex-col gap-1.5'
              >
                <label className='text-xs font-medium text-muted-foreground text-right'>
                  {setting.key}
                </label>
                <input
                  className='block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring text-right'
                  defaultValue={setting.value}
                />
              </div>
            ))}
            {settings.length === 0 && (
              <p className='text-xs text-muted-foreground'>تنظیماتی یافت نشد.</p>
            )}
          </div>
        )}

        <div className='mt-4 flex justify-end'>
          <ActionButton
            variant='solid'
            size='md'
            className='rounded-lg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
            onClick={onSave}
          >
            ذخیره تغییرات
          </ActionButton>
        </div>
      </CardContent>
    </Card>
  )
}
