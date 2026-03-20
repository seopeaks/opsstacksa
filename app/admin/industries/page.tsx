import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Plus } from 'lucide-react'

export const metadata: Metadata = { title: 'Industries' }

export default async function AdminIndustriesPage() {
  const industries = await prisma.industry.findMany({
    include: { _count: { select: { vendors: true } } },
    orderBy: { sortOrder: 'asc' },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Industries</h1>
        <Link
          href="/admin/industries/new"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          <Plus size={16} /> Add Industry
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Name</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Slug</th>
              <th className="text-right px-4 py-3 font-semibold text-slate-700">Vendors</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {industries.map((ind) => (
              <tr key={ind.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span>{ind.icon}</span>
                    <span className="font-medium text-slate-900">{ind.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-400 hidden md:table-cell text-xs">{ind.slug}</td>
                <td className="px-4 py-3 text-right font-medium text-slate-700">{ind._count.vendors}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${ind.published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                    {ind.published ? 'Live' : 'Draft'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
