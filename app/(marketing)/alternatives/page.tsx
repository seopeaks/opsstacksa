import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Software Alternatives — South Africa',
  description: 'Looking for an alternative to popular business software? Browse SA-focused alternatives to QuickBooks, Xero, Sage and more.',
  path: '/alternatives',
})

export default async function AlternativesPage() {
  const alternatives = await prisma.alternativePage.findMany({
    where: { published: true },
    include: {
      alternativeOf: { select: { name: true } },
      alternativeTo: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 60,
  })

  const byTarget = new Map<string, typeof alternatives>()
  for (const alt of alternatives) {
    const key = alt.alternativeOf.name
    if (!byTarget.has(key)) byTarget.set(key, [])
    byTarget.get(key)!.push(alt)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span className="text-slate-900">Alternatives</span>
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
        Software Alternatives for South African Businesses
      </h1>
      <p className="text-lg text-slate-500 mb-10 max-w-2xl">
        Not happy with your current software? Browse alternatives with SA pricing and local support.
      </p>

      {byTarget.size === 0 ? (
        <p className="text-slate-500 text-center py-12">Alternative pages are being compiled. Check back soon.</p>
      ) : (
        <div className="space-y-10">
          {Array.from(byTarget.entries()).map(([targetName, alts]) => (
            <div key={targetName}>
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                Alternatives to {targetName}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {alts.map((alt) => (
                  <Link
                    key={alt.id}
                    href={`/alternatives/${alt.slug}`}
                    className="group bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all"
                  >
                    <p className="font-semibold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                      {alt.alternativeTo.name} as an alternative →
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
