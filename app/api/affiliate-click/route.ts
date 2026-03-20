import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const { linkId } = await req.json()
    if (!linkId) return NextResponse.json({ error: 'linkId required' }, { status: 400 })

    await prisma.affiliateLink.update({
      where: { id: linkId },
      data: { clicks: { increment: 1 } },
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Error' }, { status: 500 })
  }
}
