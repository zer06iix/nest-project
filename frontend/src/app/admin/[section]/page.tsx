import { AdminRouter } from '@/components/admin/admin-router'

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const { section } = await params
  return <AdminRouter section={section} />
}
