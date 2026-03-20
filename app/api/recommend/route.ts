import { NextResponse } from 'next/server'
import { getRecommendations } from '@/lib/recommendation'
import { z } from 'zod'

const schema = z.object({
  industry: z.string().optional(),
  staffCount: z.number().optional(),
  budget: z.number().optional(),
  city: z.string().optional(),
  requiredFeatures: z.array(z.string()).optional(),
  selfSetup: z.boolean().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const input = schema.parse(body)
    const vendors = await getRecommendations(input)
    return NextResponse.json({ vendors })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues }, { status: 400 })
    }
    console.error('Recommend error:', err)
    return NextResponse.json({ vendors: [] }, { status: 200 })
  }
}
