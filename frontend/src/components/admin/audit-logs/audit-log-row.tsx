import type { AuditLog } from '@/lib/admin-api'

export function AuditLogRow({ log }: { log: AuditLog }) {
  return (
    <div className='flex items-center gap-3 px-4 py-3 last:pb-0'>
      <span className='flex size-6 items-center justify-center rounded-md bg-muted text-muted-foreground text-xs'>
        {log.adminId?.slice(0, 1) ?? '—'}
      </span>
      <div className='min-w-0 flex-1'>
        <b className='text-sm text-foreground block'>{log.adminId || 'سیستم'}</b>
        <p className='text-xs text-muted-foreground'>{log.action}</p>
      </div>
      <span className='flex size-6 items-center justify-center rounded-md bg-muted text-muted-foreground text-xs'>
        {log.entityType}
      </span>
      <time className='text-xs text-muted-foreground whitespace-nowrap'>{log.createdAt}</time>
    </div>
  )
}

export function AuditLogEmptyRow() {
  return (
    <div className='flex items-center gap-3 px-4 py-8 text-center'>
      <span className='flex size-6 items-center justify-center rounded-md bg-muted text-muted-foreground text-xs'>
        —
      </span>
      <div className='min-w-0 flex-1'>
        <b className='text-sm text-foreground block'>داده‌ای موجود نیست</b>
        <p className='text-xs text-muted-foreground'>هیچ ثبت‌وقایعی ثبت نشده است.</p>
      </div>
      <span className='flex size-6 items-center justify-center rounded-md bg-muted text-muted-foreground text-xs'>
        —
      </span>
      <time className='text-xs text-muted-foreground whitespace-nowrap'>—</time>
    </div>
  )
}
