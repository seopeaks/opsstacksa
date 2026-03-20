import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { VendorForm } from '@/components/admin/VendorForm'

export const metadata: Metadata = { title: 'New Vendor' }

export default async function NewVendorPage() {
  const [categories, industries] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
    prisma.industry.findMany({ orderBy: { name: 'asc' } }),
  ])

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/vendors" className="text-slate-400 hover:text-slate-600 text-sm">
          ← Vendors
        </Link>
        <span className="text-slate-300">/</span>
        <h1 className="text-2xl font-bold text-slate-900">New Vendor</h1>
      </div>
      <VendorForm categories={categories} industries={industries} />
    </div>
  )
}
