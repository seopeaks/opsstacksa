import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const schema = z.object({
  industryId: z.string().nullable().optional(),
  minBudget: z.number().nullable().optional(),
  maxBudget: z.number().nullable().optional(),
  minStaff: z.number().int().nullable().optional(),
  maxStaff: z.number().int().nullable().optional(),
  vendorIds: z.array(z.string()).optional(),
  weight: z.number().int().optional(),
  active: z.boolean().optional(),
})

export async function GET() {
  const rules = await prisma.recommendRule.findMany({
    include: { industry: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(rules)
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = schema.parse(body)
    const rule = await prisma.recommendRule.create({
      data: {
        industryId: data.industryId ?? null,
        minBudget: data.minBudget ?? null,
        maxBudget: data.maxBudget ?? null,
        minStaff: data.minStaff ?? null,
        maxStaff: data.maxStaff ?? null,
        vendorIds: data.vendorIds ?? [],
        weight: data.weight ?? 1,
        active: data.active ?? true,
      },
    })
    return NextResponse.json({ success: true, id: rule.id })
  } catch (err) {
    if (err instanceof z.ZodError) return NextResponse.json({ error: err.issues }, { status: 400 })
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
