import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

export async function GET() {
  const vendors = await prisma.vendor.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, name: true, slug: true, published: true },
  })
  return NextResponse.json(vendors)
}

const vendorSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  tagline: z.string().optional(),
  description: z.string().optional(),
  longDescription: z.string().optional(),
  websiteUrl: z.string().url().optional().or(z.literal('')),
  affiliateUrl: z.string().url().optional().or(z.literal('')),
  pricingModel: z.string().optional(),
  priceFrom: z.number().optional().nullable(),
  trialDays: z.number().optional().nullable(),
  rating: z.number().min(0).max(5).optional().nullable(),
  featured: z.boolean().optional(),
  verified: z.boolean().optional(),
  published: z.boolean().optional(),
  saHosted: z.boolean().optional(),
  mobileApp: z.boolean().optional(),
  apiAvailable: z.boolean().optional(),
  selfSetup: z.boolean().optional(),
  metaTitle: z.string().optional(),
  metaDesc: z.string().optional(),
  categoryIds: z.array(z.string()).optional(),
  industryIds: z.array(z.string()).optional(),
  pros: z.string().optional(),
  cons: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = vendorSchema.parse(body)
    const { categoryIds, industryIds, pros, cons, ...vendorData } = data

    const vendor = await prisma.vendor.create({
      data: {
        ...vendorData,
        websiteUrl: vendorData.websiteUrl || null,
        affiliateUrl: vendorData.affiliateUrl || null,
      },
    })

    if (categoryIds?.length) {
      await prisma.vendorCategory.createMany({
        data: categoryIds.map((catId, i) => ({
          vendorId: vendor.id,
          categoryId: catId,
          primary: i === 0,
        })),
        skipDuplicates: true,
      })
    }

    if (industryIds?.length) {
      await prisma.vendorIndustry.createMany({
        data: industryIds.map((indId) => ({
          vendorId: vendor.id,
          industryId: indId,
        })),
        skipDuplicates: true,
      })
    }

    if (pros) {
      await prisma.contentBlock.create({
        data: { vendorId: vendor.id, slot: 'pros', content: pros },
      })
    }
    if (cons) {
      await prisma.contentBlock.create({
        data: { vendorId: vendor.id, slot: 'cons', content: cons },
      })
    }

    if (vendorData.affiliateUrl) {
      await prisma.affiliateLink.create({
        data: { vendorId: vendor.id, url: vendorData.affiliateUrl, label: 'Primary', active: true },
      })
    }

    return NextResponse.json({ success: true, id: vendor.id })
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: err.issues }, { status: 400 })
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
