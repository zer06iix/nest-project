import { toast } from 'sonner'

/** Shows the standard "this part is under development" notice. */
export function notifySoon(feature?: string) {
  toast.info(feature ?? 'به‌زودی', {
    id: `soon-${feature ?? 'generic'}`,
    description: 'این بخش در حال توسعه است و به‌زودی فعال می‌شود.',
  })
}
