import { prisma } from '@/lib/prisma'

export default async function AnalyticsPage() {
  const [
    totalVendors,
    publishedVendors,
    totalLeads,
    recentLeads,
    totalClicks,
    topLinks,
    leadsByType,
    totalCategories,
    totalCityPages,
    totalComparisonPages,
    totalAlternativePages,
    totalBestForPages,
    totalGuides,
  ] = await Promise.all([
    prisma.vendor.count(),
    prisma.vendor.count({ where: { published: true } }),
    prisma.lead.count(),
    prisma.lead.findMany({ orderBy: { createdAt: 'desc' }, take: 10 }),
    prisma.affiliateLink.aggregate({ _sum: { clicks: true } }),
    prisma.affiliateLink.findMany({
      orderBy: { clicks: 'desc' },
      take: 10,
      include: { vendor: { select: { name: true } } },
    }),
    prisma.lead.groupBy({ by: ['type'], _count: true }),
    prisma.category.count({ where: { published: true } }),
    prisma.cityPage.count({ where: { published: true } }),
    prisma.comparisonPage.count({ where: { published: true } }),
    prisma.alternativePage.count({ where: { published: true } }),
    prisma.bestForPage.count({ where: { published: true } }),
    prisma.guide.count({ where: { published: true } }),
  ])

  const pageCount = totalCityPages + totalComparisonPages + totalAlternativePages + totalBestForPages

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 mb-6">Analytics</h1>

      {/* Overview stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Published Vendors', value: publishedVendors, sub: `${totalVendors} total` },
          { label: 'Total Leads', value: totalLeads },
          { label: 'Affiliate Clicks', value: totalClicks._sum.clicks ?? 0 },
          { label: 'Published Pages', value: pageCount, sub: `${totalGuides} guides · ${totalCategories} categories` },
        ].map(({ label, value, sub }) => (
          <div key={label} className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500 uppercase tracking-wide">{label}</p>
            <p className="text-3xl font-bold text-slate-900 mt-1">{value.toLocaleString()}</p>
            {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Leads by type */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Leads by Type</h2>
          {leadsByType.length === 0 ? (
            <p className="text-sm text-slate-400">No leads yet.</p>
          ) : (
            <div className="space-y-2">
              {leadsByType.map(({ type, _count }) => (
                <div key={type} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">{type}</span>
                  <span className="text-sm font-semibold text-slate-900">{_count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top affiliate links */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Top Affiliate Links</h2>
          {topLinks.length === 0 ? (
            <p className="text-sm text-slate-400">No clicks tracked yet.</p>
          ) : (
            <div className="space-y-2">
              {topLinks.map((link) => (
                <div key={link.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{link.vendor.name}</p>
                    <p className="text-xs text-slate-400">{link.label}</p>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">{link.clicks} clicks</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent leads */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 lg:col-span-2">
          <h2 className="font-semibold text-slate-900 mb-4">Recent Leads</h2>
          {recentLeads.length === 0 ? (
            <p className="text-sm text-slate-400">No leads yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-100">
                  <tr>
                    <th className="text-left pb-2 font-medium text-slate-500">Email</th>
                    <th className="text-left pb-2 font-medium text-slate-500">Type</th>
                    <th className="text-left pb-2 font-medium text-slate-500">Source</th>
                    <th className="text-left pb-2 font-medium text-slate-500">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {recentLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td className="py-2 text-slate-900">{lead.email}</td>
                      <td className="py-2 text-slate-500">{lead.type}</td>
                      <td className="py-2 text-slate-500 text-xs">{lead.source ?? '—'}</td>
                      <td className="py-2 text-slate-400 text-xs">
                        {new Date(lead.createdAt).toLocaleDateString('en-ZA')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Programmatic page counts */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="font-semibold text-slate-900 mb-4">Programmatic Pages</h2>
          <div className="space-y-2">
            {[
              { label: 'City × Category', count: totalCityPages },
              { label: 'Comparison Pages', count: totalComparisonPages },
              { label: 'Alternative Pages', count: totalAlternativePages },
              { label: 'Best-For Pages', count: totalBestForPages },
              { label: 'Guides', count: totalGuides },
            ].map(({ label, count }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-slate-700">{label}</span>
                <span className="text-sm font-semibold text-slate-900">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-400 mt-6">
        For detailed traffic analytics, connect Google Analytics 4 via the{' '}
        <code className="bg-slate-100 px-1 rounded">NEXT_PUBLIC_GA4_ID</code> environment variable and view reports in{' '}
        <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
          Google Analytics
        </a>.
      </p>
    </div>
  )
}
