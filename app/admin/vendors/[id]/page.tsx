import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { VendorForm } from '@/components/admin/VendorForm'

interface Props { params: Promise<{ id: string }> }

export const metadata: Metadata = { title: 'Edit Vendor' }

export default async function EditVendorPage({ params }: Props) {
  const { id } = await params

  const [vendor, categories, industries] = await Promise.all([
    prisma.vendor.findUnique({
      where: { id },
      include: {
        categories: true,
        industries: true,
        contentBlocks: true,
      },
    }),
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
    prisma.industry.findMany({ orderBy: { name: 'asc' } }),
  ])

  if (!vendor) notFound()

  const pros = vendor.contentBlocks.find((b) => b.slot === 'pros')?.content ?? ''
  const cons = vendor.contentBlocks.find((b) => b.slot === 'cons')?.content ?? ''

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/vendors" className="text-slate-400 hover:text-slate-600 text-sm">
          ← Vendors
        </Link>
        <span className="text-slate-300">/</span>
        <h1 className="text-2xl font-bold text-slate-900">Edit — {vendor.name}</h1>
      </div>
      <VendorForm
        vendor={{
          ...vendor,
          pros,
          cons,
          categoryIds: vendor.categories.map((c) => c.categoryId),
          industryIds: vendor.industries.map((i) => i.industryId),
        }}
        categories={categories}
        industries={industries}
      />
    </div>
  )
}
