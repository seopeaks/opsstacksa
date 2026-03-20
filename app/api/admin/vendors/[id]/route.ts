import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  longDescription: z.string().optional(),
  websiteUrl: z.string().optional(),
  affiliateUrl: z.string().optional(),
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

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const data = updateSchema.parse(body)
    const { categoryIds, industryIds, pros, cons, ...vendorData } = data

    const vendor = await prisma.vendor.update({
      where: { id },
      data: vendorData,
    })

    if (categoryIds) {
      await prisma.vendorCategory.deleteMany({ where: { vendorId: id } })
      if (categoryIds.length) {
        await prisma.vendorCategory.createMany({
          data: categoryIds.map((catId, i) => ({
            vendorId: id,
            categoryId: catId,
            primary: i === 0,
          })),
        })
      }
    }

    if (industryIds) {
      await prisma.vendorIndustry.deleteMany({ where: { vendorId: id } })
      if (industryIds.length) {
        await prisma.vendorIndustry.createMany({
          data: industryIds.map((indId) => ({ vendorId: id, industryId: indId })),
        })
      }
    }

    if (pros !== undefined) {
      await prisma.contentBlock.deleteMany({ where: { vendorId: id, slot: 'pros' } })
      if (pros) await prisma.contentBlock.create({ data: { vendorId: id, slot: 'pros', content: pros } })
    }
    if (cons !== undefined) {
      await prisma.contentBlock.deleteMany({ where: { vendorId: id, slot: 'cons' } })
      if (cons) await prisma.contentBlock.create({ data: { vendorId: id, slot: 'cons', content: cons } })
    }

    return NextResponse.json({ success: true, id: vendor.id })
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: err.issues }, { status: 400 })
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.vendor.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
