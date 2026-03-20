import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'

export const metadata: Metadata = { title: 'Leads' }

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  converted: 'bg-green-100 text-green-700',
  closed: 'bg-slate-100 text-slate-500',
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; type?: string }>
}) {
  const { status, type } = await searchParams

  const leads = await prisma.lead.findMany({
    where: {
      ...(status ? { status } : {}),
      ...(type ? { type } : {}),
    },
    include: {
      vendor: { select: { name: true, slug: true } },
      city: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 100,
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
        <div className="flex gap-2 text-sm">
          <a href="/admin/leads" className={`px-3 py-1.5 rounded-lg border ${!status ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
            All
          </a>
          {['new', 'contacted', 'converted', 'closed'].map((s) => (
            <a
              key={s}
              href={`/admin/leads?status=${s}`}
              className={`px-3 py-1.5 rounded-lg border capitalize ${status === s ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {s}
            </a>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Contact</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Type</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden lg:table-cell">Vendor</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden lg:table-cell">Source</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Status</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-900">{lead.name ?? '—'}</p>
                  <p className="text-xs text-slate-400">{lead.email ?? lead.phone ?? '—'}</p>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-slate-600 capitalize">{lead.type}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-slate-600">{lead.vendor?.name ?? '—'}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-slate-400 text-xs">{lead.source ?? '—'}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[lead.status] ?? 'bg-slate-100 text-slate-500'}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-slate-400 text-xs">
                  {new Date(lead.createdAt).toLocaleDateString('en-ZA')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && (
          <div className="py-12 text-center text-slate-400 text-sm">No leads found.</div>
        )}
      </div>
    </div>
  )
}
