import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'

export const metadata: Metadata = { title: 'Affiliate Links' }

export default async function AffiliateLinksPage() {
  const links = await prisma.affiliateLink.findMany({
    include: { vendor: { select: { name: true } } },
    orderBy: { clicks: 'desc' },
  })

  const totalClicks = links.reduce((sum, l) => sum + l.clicks, 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Affiliate Links</h1>
          <p className="text-sm text-slate-500 mt-0.5">Total clicks: {totalClicks.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Vendor</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Label</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Campaign</th>
              <th className="text-right px-4 py-3 font-semibold text-slate-700">Clicks</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {links.map((link) => (
              <tr key={link.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{link.vendor.name}</td>
                <td className="px-4 py-3 text-slate-600">{link.label ?? '—'}</td>
                <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{link.campaign ?? '—'}</td>
                <td className="px-4 py-3 text-right font-mono font-semibold text-slate-900">
                  {link.clicks.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${link.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                    {link.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {links.length === 0 && (
          <div className="py-12 text-center text-slate-400 text-sm">No affiliate links yet.</div>
        )}
      </div>
    </div>
  )
}
