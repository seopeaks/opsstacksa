import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Business Software Guides for South African SMEs',
  description: 'Expert buying guides to help South African business owners choose the right software. Accounting, payroll, POS, CRM and more.',
  path: '/guides',
})

export default async function GuidesPage() {
  const guides = await prisma.guide.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: { publishedAt: 'desc' },
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span className="text-slate-900">Guides</span>
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Business Software Guides</h1>
      <p className="text-lg text-slate-500 mb-10 max-w-2xl">
        In-depth buying guides for South African business owners. Find the right tools for your industry and budget.
      </p>

      {guides.length === 0 ? (
        <p className="text-slate-500 text-center py-12">Guides are being written. Check back soon.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={`/guides/${guide.slug}`}
              className="group bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md hover:border-blue-200 transition-all"
            >
              {guide.category && (
                <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded mb-3">
                  {guide.category.name}
                </span>
              )}
              <h2 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                {guide.title}
              </h2>
              {guide.excerpt && (
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{guide.excerpt}</p>
              )}
              {guide.publishedAt && (
                <p className="text-xs text-slate-400 mt-4">
                  {new Date(guide.publishedAt).toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' })}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
