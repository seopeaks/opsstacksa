import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta, buildBreadcrumbSchema } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = await prisma.guide.findUnique({ where: { slug } })
  if (!guide) return {}
  return buildMeta({
    title: guide.metaTitle ?? guide.title,
    description: guide.metaDesc ?? guide.excerpt ?? undefined,
    path: `/guides/${slug}`,
  })
}

export async function generateStaticParams() {
  const guides = await prisma.guide.findMany({ where: { published: true }, select: { slug: true } })
  return guides.map((g) => ({ slug: g.slug }))
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params

  const guide = await prisma.guide.findUnique({
    where: { slug, published: true },
    include: { category: true },
  })

  if (!guide) notFound()

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/guides' },
    ...(guide.category ? [{ name: guide.category.name, url: `/categories/${guide.category.slug}` }] : []),
    { name: guide.title, url: `/guides/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {' / '}
            <Link href="/guides" className="hover:text-blue-600">Guides</Link>
            {guide.category && (
              <> {' / '}<Link href={`/categories/${guide.category.slug}`} className="hover:text-blue-600">{guide.category.name}</Link></>
            )}
          </nav>
          {guide.category && (
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded mb-3">
              {guide.category.name}
            </span>
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {guide.h1 ?? guide.title}
          </h1>
          {guide.excerpt && (
            <p className="text-lg text-slate-500">{guide.excerpt}</p>
          )}
          {guide.publishedAt && (
            <p className="text-xs text-slate-400 mt-4">
              Published {new Date(guide.publishedAt).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {guide.content ? (
          <div className="prose" dangerouslySetInnerHTML={{ __html: guide.content }} />
        ) : (
          <p className="text-slate-500">Content coming soon.</p>
        )}

        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-500 mb-2">
            This guide is part of the OpsStack SA editorial series.{' '}
            <Link href="/editorial-policy" className="text-blue-600 hover:underline">Read our editorial policy</Link>.
          </p>
          <Link href="/guides" className="text-blue-600 hover:underline text-sm font-medium">
            ← Back to all guides
          </Link>
        </div>
      </div>
    </>
  )
}
