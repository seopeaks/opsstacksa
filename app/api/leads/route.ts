import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const schema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().optional(),
  type: z.enum(['demo', 'setup-help', 'quote', 'general']),
  source: z.string().optional(),
  vendorId: z.string().optional(),
  consent: z.boolean(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = schema.parse(body)

    if (!data.consent) {
      return NextResponse.json({ error: 'Consent required' }, { status: 400 })
    }

    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        message: data.message,
        type: data.type,
        source: data.source,
        vendorId: data.vendorId,
        consent: data.consent,
        utmSource: data.utmSource,
        utmMedium: data.utmMedium,
        utmCampaign: data.utmCampaign,
      },
    })

    return NextResponse.json({ success: true, id: lead.id })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues }, { status: 400 })
    }
    console.error('Lead creation error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
