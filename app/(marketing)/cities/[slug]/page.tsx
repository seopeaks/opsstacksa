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
  const page = await prisma.cityPage.findUnique({
    where: { slug },
    include: { city: true, category: true },
  })
  if (!page) return {}
  return buildMeta({
    title: page.metaTitle ?? `Best ${page.category.name} in ${page.city.name}, South Africa`,
    description: page.metaDesc ?? `Compare the best ${page.category.name.toLowerCase()} options available to businesses in ${page.city.name}.`,
    path: `/cities/${slug}`,
  })
}

export async function generateStaticParams() {
  const pages = await prisma.cityPage.findMany({ where: { published: true }, select: { slug: true }, take: 200 })
  return pages.map((p) => ({ slug: p.slug }))
}

export default async function CityPageRoute({ params }: Props) {
  const { slug } = await params

  const page = await prisma.cityPage.findUnique({
    where: { slug, published: true },
    include: { city: true, category: true, industry: true },
  })

  if (!page) notFound()

  const rawVendors = await prisma.vendor.findMany({
    where: {
      published: true,
      categories: { some: { categoryId: page.categoryId } },
    },
    include: { affiliateLinks: { where: { active: true }, take: 1 } },
    orderBy: [{ featured: 'desc' }, { rating: 'desc' }],
    take: 8,
  })
  const vendors = rawVendors.map((v) => ({ ...v, affiliateLinkId: v.affiliateLinks[0]?.id ?? null }))

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: page.category.name, url: `/categories/${page.category.slug}` },
    { name: `${page.city.name}`, url: `/cities/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {' / '}
            <Link href={`/categories/${page.category.slug}`} className="hover:text-blue-600">{page.category.name}</Link>
            {' / '}
            <span className="text-slate-900">{page.city.name}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            {page.h1 ?? `Best ${page.category.name} in ${page.city.name}`}
          </h1>
          {page.intro && <p className="text-lg text-slate-500">{page.intro}</p>}
          {!page.intro && (
            <p className="text-lg text-slate-500">
              Compare the best {page.category.name.toLowerCase()} options for businesses in {page.city.name}, {page.city.province}, South Africa.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {vendors.length > 0 ? (
          <div className="space-y-4">
            {vendors.map((v, i) => (
              <VendorCard key={v.id} vendor={v} rank={i + 1} source={`/cities/${slug}`} />
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-center py-12">
            Listings for this page are being compiled.
          </p>
        )}
      </div>
    </>
  )
}
