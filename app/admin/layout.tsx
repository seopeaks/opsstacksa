import { AdminSidebar } from '@/components/admin/AdminSidebar'

export const metadata = {
  title: { template: '%s | OpsStack SA Admin', default: 'Admin — OpsStack SA' },
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  )
}
