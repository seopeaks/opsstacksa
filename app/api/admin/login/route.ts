import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { password } = await req.json()

  const correct = process.env.ADMIN_PASSWORD ?? 'changeme123'
  const secret = process.env.ADMIN_SESSION_SECRET ?? 'opsstacksa-secret'

  if (password !== correct) {
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 })
  }

  const res = NextResponse.json({ success: true })
  res.cookies.set('admin_session', secret, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ success: true })
  res.cookies.delete('admin_session')
  return res
}
