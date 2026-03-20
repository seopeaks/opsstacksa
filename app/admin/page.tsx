import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Users, Store, Link2, TrendingUp } from 'lucide-react'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function AdminDashboard() {
  const [vendorCount, leadCount, affiliateLinkCount, newLeads] = await Promise.all([
    prisma.vendor.count(),
    prisma.lead.count(),
    prisma.affiliateLink.count(),
    prisma.lead.findMany({
      where: { status: 'new' },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: { vendor: { select: { name: true } } },
    }),
  ])

  const totalClicks = await prisma.affiliateLink.aggregate({ _sum: { clicks: true } })

  const stats = [
    { label: 'Total Vendors', value: vendorCount, icon: Store, href: '/admin/vendors', color: 'text-blue-600 bg-blue-100' },
    { label: 'Total Leads', value: leadCount, icon: Users, href: '/admin/leads', color: 'text-green-600 bg-green-100' },
    { label: 'Affiliate Links', value: affiliateLinkCount, icon: Link2, href: '/admin/affiliate-links', color: 'text-purple-600 bg-purple-100' },
    { label: 'Total Clicks', value: totalClicks._sum.clicks ?? 0, icon: TrendingUp, href: '/admin/analytics', color: 'text-amber-600 bg-amber-100' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}>
                <stat.icon size={18} />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-sm text-slate-500 mt-0.5">{stat.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-900">Latest Leads</h2>
          <Link href="/admin/leads" className="text-sm text-blue-600 hover:underline">View all</Link>
        </div>
        {newLeads.length === 0 ? (
          <p className="text-slate-500 text-sm py-4 text-center">No leads yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {newLeads.map((lead) => (
              <div key={lead.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-slate-900 text-sm">{lead.name ?? lead.email ?? 'Anonymous'}</p>
                  <p className="text-xs text-slate-400">{lead.type} · {lead.source}</p>
                </div>
                <div className="flex items-center gap-2">
                  {lead.vendor && (
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {lead.vendor.name}
                    </span>
                  )}
                  <span className="text-xs text-slate-400">
                    {new Date(lead.createdAt).toLocaleDateString('en-ZA')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
