import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Compare Business Software — South Africa',
  description: 'Side-by-side comparisons of popular business software for South African businesses. Find the best tool for your needs.',
  path: '/compare',
})

export default async function ComparePage() {
  const comparisons = await prisma.comparisonPage.findMany({
    where: { published: true },
    include: {
      vendorA: { select: { name: true } },
      vendorB: { select: { name: true } },
      category: { select: { name: true, slug: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 50,
  })

  const byCategory = new Map<string, typeof comparisons>()
  for (const comp of comparisons) {
    const key = comp.category?.name ?? 'Other'
    if (!byCategory.has(key)) byCategory.set(key, [])
    byCategory.get(key)!.push(comp)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span className="text-slate-900">Compare</span>
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Compare Software</h1>
      <p className="text-lg text-slate-500 mb-10 max-w-2xl">
        Head-to-head comparisons of popular business software for South African SMEs.
      </p>

      {byCategory.size === 0 ? (
        <p className="text-slate-500 text-center py-12">Comparison pages are being created. Check back soon.</p>
      ) : (
        <div className="space-y-10">
          {Array.from(byCategory.entries()).map(([catName, comps]) => (
            <div key={catName}>
              <h2 className="text-lg font-bold text-slate-900 mb-4">{catName}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {comps.map((comp) => (
                  <Link
                    key={comp.id}
                    href={`/compare/${comp.slug}`}
                    className="group bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all"
                  >
                    <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-sm">
                      {comp.vendorA.name} vs {comp.vendorB.name}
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
