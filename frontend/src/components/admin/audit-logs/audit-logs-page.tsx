'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminFrame } from '@/components/admin/layout'
import { CARD } from '@/components/admin/overview/theme'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { cn } from '@/lib/utils'
import { PageLoading } from '@/components/admin/shared/page-loading'
import { fetchAuditLogs, type AuditLog } from '@/lib/admin-api'
import { useIsDemo } from '@/lib/auth'
import { DEMO_AUDIT_LOGS } from '@/lib/admin-demo'
import { AuditLogEmptyRow, AuditLogRow } from './audit-log-row'

const PAGE = 1

export function AuditLogsPage() {
  const isDemo = useIsDemo()
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    if (isDemo) {
      setLogs(DEMO_AUDIT_LOGS)
      setLoading(false)
      return
    }

    fetchAuditLogs({ page: PAGE, limit: 20 })
      .then(data => setLogs(data.items ?? []))
      .catch(() => {
        setLogs([])
        toast.error('دریافت گزارش فعالیت مدیران ناموفق بود.', { id: 'audit-logs-load-error' })
      })
      .finally(() => setLoading(false))
  }, [isDemo])

  if (loading) return <PageLoading title='گزارش فعالیت مدیران' />

  return (
    <AdminFrame title='گزارش فعالیت مدیران'>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='امنیت و شفافیت'
          title='گزارش فعالیت مدیران'
          description='این گزارش فقط خواندنی است و تغییرات حساس را ثبت می‌کند.'
        />

        <div className={cn(CARD, 'overflow-hidden')}>
          <div className='divide-y divide-[#eadfdb]'>
            {logs.map(log => (
              <AuditLogRow
                key={log.id}
                log={log}
              />
            ))}
            {logs.length === 0 && <AuditLogEmptyRow />}
          </div>
          <div className='border-t border-[#eadfdb] px-5 py-3.5 text-xs text-[#6b6065]'>
            صفحه {PAGE.toLocaleString('fa-IR')}
          </div>
        </div>
      </div>
    </AdminFrame>
  )
}
