import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function SponsorsPage() {
  const sponsors = await prisma.sponsor.findMany({
    include: {
      vendor: { select: { name: true } },
      category: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-900">Sponsors</h1>
        <Link
          href="/admin/sponsors/new"
          className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Sponsor
        </Link>
      </div>

      {sponsors.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-slate-500 mb-4">No sponsors yet.</p>
          <Link href="/admin/sponsors/new" className="text-blue-600 hover:underline text-sm">
            Add your first sponsor →
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Vendor</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Slot</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Category</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Label</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Active</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sponsors.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">{s.vendor?.name ?? '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{s.slot}</td>
                  <td className="px-4 py-3 text-slate-600">{s.category?.name ?? 'All'}</td>
                  <td className="px-4 py-3 text-slate-600">{s.label ?? '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${s.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                      {s.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/sponsors/${s.id}`} className="text-blue-600 hover:underline text-xs">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
