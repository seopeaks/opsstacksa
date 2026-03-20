import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const schema = z.object({
  vendorId: z.string().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  slot: z.string().min(1),
  label: z.string().optional(),
  url: z.string().url().optional().or(z.literal('')),
  startDate: z.string().optional().nullable(),
  endDate: z.string().optional().nullable(),
  active: z.boolean().default(true),
})

export async function GET() {
  const sponsors = await prisma.sponsor.findMany({
    include: {
      vendor: { select: { name: true } },
      category: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(sponsors)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = schema.parse(body)
    const sponsor = await prisma.sponsor.create({
      data: {
        vendorId: data.vendorId || null,
        categoryId: data.categoryId || null,
        slot: data.slot,
        label: data.label,
        url: data.url || null,
        startDate: data.startDate ? new Date(data.startDate) : null,
        endDate: data.endDate ? new Date(data.endDate) : null,
        active: data.active,
      },
    })
    return NextResponse.json({ success: true, id: sponsor.id })
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: err.issues }, { status: 400 })
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
