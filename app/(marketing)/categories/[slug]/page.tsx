import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { buildMeta, buildBreadcrumbSchema, buildFAQSchema } from '@/lib/seo'
import { VendorCard } from '@/components/ui/VendorCard'
import { LeadForm } from '@/components/ui/LeadForm'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = await prisma.category.findUnique({ where: { slug } })
  if (!cat) return {}
  return buildMeta({
    title: cat.metaTitle ?? `Best ${cat.name} Software in South Africa`,
    description: cat.metaDesc ?? `Compare the best ${cat.name.toLowerCase()} software for South African businesses. ZAR pricing, free trials, expert reviews.`,
    path: `/categories/${slug}`,
  })
}

export async function generateStaticParams() {
  const cats = await prisma.category.findMany({ where: { published: true }, select: { slug: true } })
  return cats.map((c) => ({ slug: c.slug }))
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params

  const category = await prisma.category.findUnique({
    where: { slug, published: true },
    include: {
      faqs: { orderBy: { sortOrder: 'asc' } },
      vendors: {
        include: {
          vendor: {
            include: {
              pricingTiers: true,
              contentBlocks: { where: { slot: 'pros' } },
              affiliateLinks: { where: { active: true }, take: 1 },
            },
          },
        },
        orderBy: [
          { vendor: { featured: 'desc' } },
          { vendor: { rating: 'desc' } },
        ],
      },
    },
  })

  if (!category) notFound()

  const vendors = category.vendors.map((vc) => ({
    ...vc.vendor,
    affiliateLinkId: vc.vendor.affiliateLinks[0]?.id ?? null,
  }))

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Categories', url: '/categories' },
    { name: category.name, url: `/categories/${slug}` },
  ])

  const faqSchema = category.faqs.length > 0
    ? buildFAQSchema(category.faqs.map((f) => ({ question: f.question, answer: f.answer })))
    : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {' / '}
            <Link href="/categories" className="hover:text-blue-600">Categories</Link>
            {' / '}
            <span className="text-slate-900">{category.name}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Best {category.name} Software in South Africa
          </h1>
          {category.description && (
            <p className="text-lg text-slate-500 max-w-2xl">{category.description}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            {vendors.length === 0 ? (
              <p className="text-slate-500 text-center py-12">
                We're still reviewing tools in this category. Check back soon.
              </p>
            ) : (
              <div className="space-y-4">
                {vendors.map((vendor, i) => (
                  <VendorCard
                    key={vendor.id}
                    vendor={vendor}
                    rank={i + 1}
                    source={`/categories/${slug}`}
                    highlights={
                      vendor.contentBlocks[0]?.content
                        ? vendor.contentBlocks[0].content.split('\n').filter(Boolean)
                        : undefined
                    }
                  />
                ))}
              </div>
            )}

            {/* FAQs */}
            {category.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="text-xl font-bold text-slate-900 mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {category.faqs.map((faq) => (
                    <div key={faq.id} className="bg-white border border-slate-200 rounded-xl p-5">
                      <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="mt-8 lg:mt-0 space-y-6">
            <LeadForm
              type="setup-help"
              source={`/categories/${slug}`}
              title="Need help choosing?"
              description="Tell us about your business and we'll match you with the right tool."
            />
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="font-semibold text-slate-900 mb-3">Related pages</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/recommend" className="text-blue-600 hover:underline">
                    Get a full stack recommendation →
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="text-blue-600 hover:underline">
                    Compare {category.name.toLowerCase()} tools →
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="text-blue-600 hover:underline">
                    {category.name} buying guides →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
