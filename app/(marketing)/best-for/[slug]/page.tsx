import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta, buildBreadcrumbSchema } from '@/lib/seo'
import { VendorCard } from '@/components/ui/VendorCard'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await prisma.bestForPage.findUnique({ where: { slug } })
  if (!page) return {}
  return buildMeta({
    title: page.metaTitle ?? page.title,
    description: page.metaDesc ?? page.intro ?? undefined,
    path: `/best-for/${slug}`,
  })
}

export async function generateStaticParams() {
  const pages = await prisma.bestForPage.findMany({ where: { published: true }, select: { slug: true } })
  return pages.map((p) => ({ slug: p.slug }))
}

export default async function BestForPage({ params }: Props) {
  const { slug } = await params

  const page = await prisma.bestForPage.findUnique({
    where: { slug, published: true },
    include: { category: true, industry: true },
  })

  if (!page) notFound()

  // Get relevant vendors
  const rawVendors = await prisma.vendor.findMany({
    where: {
      published: true,
      ...(page.categoryId ? { categories: { some: { categoryId: page.categoryId } } } : {}),
      ...(page.industryId ? { industries: { some: { industryId: page.industryId } } } : {}),
    },
    include: { affiliateLinks: { where: { active: true }, take: 1 } },
    orderBy: [{ featured: 'desc' }, { rating: 'desc' }],
    take: 6,
  })
  const vendors = rawVendors.map((v) => ({ ...v, affiliateLinkId: v.affiliateLinks[0]?.id ?? null }))

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    ...(page.category ? [{ name: page.category.name, url: `/categories/${page.category.slug}` }] : []),
    { name: page.title, url: `/best-for/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {page.category && (
              <> / <Link href={`/categories/${page.category.slug}`} className="hover:text-blue-600">{page.category.name}</Link></>
            )}
            {' / '}<span className="text-slate-900">{page.title}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            {page.h1 ?? page.title}
          </h1>
          {page.intro && <p className="text-lg text-slate-500">{page.intro}</p>}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {vendors.length > 0 ? (
          <div className="space-y-4">
            {vendors.map((v, i) => (
              <VendorCard key={v.id} vendor={v} rank={i + 1} source={`/best-for/${slug}`} />
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-center py-12">
            Content for this page is being compiled. Check back soon.
          </p>
        )}
      </div>
    </>
  )
}
