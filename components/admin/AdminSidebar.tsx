'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, Store, Tags, Building2, Users,
  Link2, Gift, Settings, Wand2, BarChart3, LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const nav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Vendors', href: '/admin/vendors', icon: Store },
  { label: 'Categories', href: '/admin/categories', icon: Tags },
  { label: 'Industries', href: '/admin/industries', icon: Building2 },
  { label: 'Leads', href: '/admin/leads', icon: Users },
  { label: 'Affiliate Links', href: '/admin/affiliate-links', icon: Link2 },
  { label: 'Sponsors', href: '/admin/sponsors', icon: Gift },
  { label: 'Recommend Rules', href: '/admin/recommend-rules', icon: Settings },
  { label: 'Page Generator', href: '/admin/page-generator', icon: Wand2 },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/admin/login', { method: 'DELETE' })
    router.push('/admin/login')
  }

  return (
    <aside className="w-56 bg-slate-900 text-slate-400 flex flex-col min-h-screen shrink-0">
      <div className="px-4 py-5 border-b border-slate-800">
        <Link href="/admin" className="font-bold text-white text-sm">
          <span className="text-blue-400">Ops</span>Stack SA
          <span className="ml-2 text-xs text-slate-500">Admin</span>
        </Link>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-0.5">
        {nav.map(({ label, href, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors',
                active
                  ? 'bg-slate-800 text-white'
                  : 'hover:bg-slate-800 hover:text-white'
              )}
            >
              <Icon size={15} />
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="px-4 py-3 border-t border-slate-800 space-y-2">
        <Link href="/" className="block text-xs text-slate-500 hover:text-slate-300">
          ← View site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400 transition-colors"
        >
          <LogOut size={12} /> Sign out
        </button>
      </div>
    </aside>
  )
}
