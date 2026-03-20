import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Best Software For... — South Africa',
  description: 'Find the best software for your specific use case — small businesses, sole traders, growing teams and enterprise in South Africa.',
  path: '/best-for',
})

export default async function BestForIndexPage() {
  const pages = await prisma.bestForPage.findMany({
    where: { published: true },
    include: { category: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
    take: 60,
  })

  const byCategory = new Map<string, typeof pages>()
  for (const page of pages) {
    const key = page.category?.name ?? 'General'
    if (!byCategory.has(key)) byCategory.set(key, [])
    byCategory.get(key)!.push(page)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span className="text-slate-900">Best For</span>
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
        Best Software For...
      </h1>
      <p className="text-lg text-slate-500 mb-10 max-w-2xl">
        Curated recommendations for South African businesses of every size and type.
      </p>

      {byCategory.size === 0 ? (
        <p className="text-slate-500 text-center py-12">Pages are being compiled. Check back soon.</p>
      ) : (
        <div className="space-y-10">
          {Array.from(byCategory.entries()).map(([catName, catPages]) => (
            <div key={catName}>
              <h2 className="text-lg font-bold text-slate-900 mb-4">{catName}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {catPages.map((page) => (
                  <Link
                    key={page.id}
                    href={`/best-for/${page.slug}`}
                    className="group bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all"
                  >
                    <p className="font-semibold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                      {page.title} →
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
