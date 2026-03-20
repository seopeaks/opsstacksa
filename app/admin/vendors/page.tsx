import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Plus, Star, CheckCircle, ExternalLink } from 'lucide-react'
import { formatZAR } from '@/lib/utils'

export const metadata: Metadata = { title: 'Vendors' }

export default async function AdminVendorsPage() {
  const vendors = await prisma.vendor.findMany({
    include: {
      categories: { include: { category: true }, where: { primary: true } },
      _count: { select: { leads: true, affiliateLinks: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Vendors</h1>
        <Link
          href="/admin/vendors/new"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={16} /> Add Vendor
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Vendor</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Category</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden lg:table-cell">Price</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden lg:table-cell">Rating</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Leads</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Status</th>
              <th className="text-right px-4 py-3 font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-900">{vendor.name}</p>
                    <p className="text-xs text-slate-400">{vendor.slug}</p>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-slate-600">
                  {vendor.categories[0]?.category.name ?? '—'}
                </td>
                <td className="px-4 py-3 hidden lg:table-cell text-slate-600">
                  {vendor.priceFrom ? formatZAR(vendor.priceFrom) + '/mo' : '—'}
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  {vendor.rating ? (
                    <span className="flex items-center gap-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      {vendor.rating.toFixed(1)}
                    </span>
                  ) : '—'}
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-slate-600">
                  {vendor._count.leads}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {vendor.published && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Live</span>
                    )}
                    {!vendor.published && (
                      <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">Draft</span>
                    )}
                    {vendor.featured && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Featured</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/vendors/${vendor.slug}`}
                      target="_blank"
                      className="text-slate-400 hover:text-slate-600"
                    >
                      <ExternalLink size={14} />
                    </Link>
                    <Link
                      href={`/admin/vendors/${vendor.id}`}
                      className="text-blue-600 hover:underline font-medium text-xs px-3 py-1 border border-blue-200 rounded-lg"
                    >
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {vendors.length === 0 && (
          <div className="py-12 text-center text-slate-400 text-sm">
            No vendors yet.{' '}
            <Link href="/admin/vendors/new" className="text-blue-600 hover:underline">Add the first one</Link>.
          </div>
        )}
      </div>
    </div>
  )
}
