import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta, buildBreadcrumbSchema } from '@/lib/seo'
import { VendorCard } from '@/components/ui/VendorCard'
import { LeadForm } from '@/components/ui/LeadForm'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const ind = await prisma.industry.findUnique({ where: { slug } })
  if (!ind) return {}
  return buildMeta({
    title: ind.metaTitle ?? `Best Software for ${ind.name} in South Africa`,
    description: ind.metaDesc ?? `Compare the best operational software for ${ind.name.toLowerCase()} in South Africa. Find tools for accounting, booking, POS and more.`,
    path: `/industries/${slug}`,
  })
}

export async function generateStaticParams() {
  const industries = await prisma.industry.findMany({ where: { published: true }, select: { slug: true } })
  return industries.map((i) => ({ slug: i.slug }))
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params

  const industry = await prisma.industry.findUnique({
    where: { slug, published: true },
    include: {
      categoryLinks: {
        include: { category: { include: { vendors: { include: { vendor: true } } } } },
        orderBy: { sortOrder: 'asc' },
      },
      vendors: {
        include: {
          vendor: {
            include: {
              categories: { include: { category: true }, where: { primary: true } },
              affiliateLinks: { where: { active: true }, take: 1 },
            },
          },
        },
        orderBy: [{ vendor: { featured: 'desc' } }, { vendor: { rating: 'desc' } }],
      },
    },
  })

  if (!industry) notFound()

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Industries', url: '/industries' },
    { name: industry.name, url: `/industries/${slug}` },
  ])

  const vendors = industry.vendors.map((vi) => ({
    ...vi.vendor,
    affiliateLinkId: vi.vendor.affiliateLinks[0]?.id ?? null,
  }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {' / '}
            <Link href="/industries" className="hover:text-blue-600">Industries</Link>
            {' / '}
            <span className="text-slate-900">{industry.name}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Best Software for {industry.name} in South Africa
          </h1>
          {industry.description && (
            <p className="text-lg text-slate-500 max-w-2xl">{industry.description}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            {vendors.length > 0 ? (
              <>
                <h2 className="text-xl font-bold text-slate-900 mb-5">
                  Top-rated tools for {industry.name}
                </h2>
                <div className="space-y-4">
                  {vendors.map((vendor, i) => (
                    <VendorCard
                      key={vendor.id}
                      vendor={vendor}
                      rank={i + 1}
                      source={`/industries/${slug}`}
                    />
                  ))}
                </div>
              </>
            ) : (
              <p className="text-slate-500 text-center py-12">
                Recommendations for this industry are being compiled. Check back soon.
              </p>
            )}

            {/* Category links for this industry */}
            {industry.categoryLinks.length > 0 && (
              <div className="mt-12">
                <h2 className="text-xl font-bold text-slate-900 mb-5">
                  Software categories for {industry.name}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {industry.categoryLinks.map(({ category }) => (
                    <Link
                      key={category.id}
                      href={`/categories/${category.slug}`}
                      className="group bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all"
                    >
                      <p className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </p>
                      {category.description && (
                        <p className="text-sm text-slate-500 mt-1">{category.description}</p>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 lg:mt-0 space-y-6">
            <LeadForm
              type="setup-help"
              source={`/industries/${slug}`}
              title={`Find the right software for your ${industry.name} business`}
              description="Get a free, personalised recommendation in under 2 minutes."
            />
          </div>
        </div>
      </div>
    </>
  )
}
