import { toast } from 'sonner'

/** Shows the standard "this part is under development" notice. */
export function notifySoon(feature?: string) {
  toast.info(feature ?? 'به‌زودی', {
    id: `soon-${feature ?? 'generic'}`,
    description: 'این بخش در حال توسعه است و به‌زودی فعال می‌شود.',
  })
}

export function notifyDemo() {
  toast.warning('این بخش نمایشی است', {
    id: 'demo-notice',
    description:
      'در حالت نمایشی نمی‌توانید فروشگاه، محصول یا هیچ رکورد دیگری ایجاد، ویرایش یا حذف کنید.',
  })
}
