import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ExternalLink, Star, Check, X } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { buildMeta, buildBreadcrumbSchema, buildFAQSchema, buildSoftwareSchema } from '@/lib/seo'
import { formatZAR } from '@/lib/utils'
import { LeadForm } from '@/components/ui/LeadForm'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const vendor = await prisma.vendor.findUnique({ where: { slug } })
  if (!vendor) return {}
  return buildMeta({
    title: vendor.metaTitle ?? `${vendor.name} Review — Pricing, Features & Alternatives`,
    description: vendor.metaDesc ?? `Read our ${vendor.name} review for South African businesses. ZAR pricing, features, pros and cons, and alternatives.`,
    path: `/vendors/${slug}`,
  })
}

export async function generateStaticParams() {
  const vendors = await prisma.vendor.findMany({ where: { published: true }, select: { slug: true } })
  return vendors.map((v) => ({ slug: v.slug }))
}

export default async function VendorPage({ params }: Props) {
  const { slug } = await params

  const vendor = await prisma.vendor.findUnique({
    where: { slug, published: true },
    include: {
      categories: { include: { category: true }, where: { primary: true } },
      industries: { include: { industry: true } },
      features: { include: { feature: true } },
      pricingTiers: { orderBy: { price: 'asc' } },
      faqs: { orderBy: { sortOrder: 'asc' } },
      contentBlocks: true,
      affiliateLinks: { where: { active: true }, take: 1 },
      comparisonsA: {
        include: { vendorB: true },
        where: { published: true },
        take: 3,
      },
      alternativesOf: {
        include: { alternativeTo: true },
        where: { published: true },
        take: 3,
      },
    },
  })

  if (!vendor) notFound()

  const primaryCategory = vendor.categories[0]?.category
  const pros = vendor.contentBlocks.find((b) => b.slot === 'pros')?.content.split('\n').filter(Boolean) ?? []
  const cons = vendor.contentBlocks.find((b) => b.slot === 'cons')?.content.split('\n').filter(Boolean) ?? []
  const affiliateUrl = vendor.affiliateLinks[0]?.url ?? vendor.affiliateUrl

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    ...(primaryCategory ? [{ name: primaryCategory.name, url: `/categories/${primaryCategory.slug}` }] : []),
    { name: vendor.name, url: `/vendors/${slug}` },
  ])

  const softwareSchema = buildSoftwareSchema({
    name: vendor.name,
    description: vendor.description,
    url: vendor.websiteUrl,
    rating: vendor.rating,
    reviewCount: vendor.reviewCount,
  })

  const faqSchema = vendor.faqs.length > 0
    ? buildFAQSchema(vendor.faqs.map((f) => ({ question: f.question, answer: f.answer })))
    : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      {/* Hero */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {primaryCategory && (
              <> {' / '}<Link href={`/categories/${primaryCategory.slug}`} className="hover:text-blue-600">{primaryCategory.name}</Link></>
            )}
            {' / '}<span className="text-slate-900">{vendor.name}</span>
          </nav>

          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              {vendor.logoUrl
                ? <img src={vendor.logoUrl} alt={vendor.name} className="w-12 h-12 object-contain rounded" />
                : vendor.name.charAt(0)
              }
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-bold text-slate-900">{vendor.name}</h1>
                {vendor.verified && (
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">Verified</span>
                )}
                {vendor.saHosted && (
                  <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-full">SA Hosted</span>
                )}
              </div>
              {vendor.tagline && (
                <p className="text-lg text-slate-500 mt-1">{vendor.tagline}</p>
              )}
              <div className="flex items-center gap-4 mt-3 flex-wrap">
                {vendor.rating && (
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={16} className={s <= Math.round(vendor.rating!) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'} />
                    ))}
                    <span className="text-sm font-medium text-slate-700 ml-1">{vendor.rating.toFixed(1)}</span>
                    <span className="text-xs text-slate-400">({vendor.reviewCount} reviews)</span>
                  </div>
                )}
                {vendor.priceFrom && (
                  <span className="text-sm text-slate-600">
                    From <strong>{formatZAR(vendor.priceFrom)}/mo</strong>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            {affiliateUrl && (
              <a
                href={affiliateUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Visit {vendor.name} <ExternalLink size={14} />
              </a>
            )}
            {vendor.trialDays && (
              <span className="inline-flex items-center text-sm text-green-700 font-medium bg-green-50 px-3 py-2 rounded-lg border border-green-200">
                {vendor.trialDays}-day free trial available
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            {vendor.longDescription && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-3">About {vendor.name}</h2>
                <div className="prose text-slate-600">{vendor.longDescription}</div>
              </div>
            )}

            {/* Pros & Cons */}
            {(pros.length > 0 || cons.length > 0) && (
              <div className="grid sm:grid-cols-2 gap-4">
                {pros.length > 0 && (
                  <div className="bg-green-50 rounded-xl p-5">
                    <h3 className="font-bold text-green-900 mb-3">Pros</h3>
                    <ul className="space-y-2">
                      {pros.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-green-800">
                          <Check size={14} className="mt-0.5 flex-shrink-0" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {cons.length > 0 && (
                  <div className="bg-red-50 rounded-xl p-5">
                    <h3 className="font-bold text-red-900 mb-3">Cons</h3>
                    <ul className="space-y-2">
                      {cons.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-sm text-red-800">
                          <X size={14} className="mt-0.5 flex-shrink-0" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Pricing */}
            {vendor.pricingTiers.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Pricing</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {vendor.pricingTiers.map((tier) => (
                    <div
                      key={tier.id}
                      className={`rounded-xl border p-5 ${tier.highlighted ? 'border-blue-400 bg-blue-50' : 'border-slate-200 bg-white'}`}
                    >
                      {tier.highlighted && (
                        <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">Most Popular</span>
                      )}
                      <p className="font-bold text-slate-900 mt-1">{tier.name}</p>
                      <p className="text-2xl font-bold text-slate-900 mt-2">
                        {formatZAR(tier.price)}
                        <span className="text-sm font-normal text-slate-500">/{tier.period}</span>
                      </p>
                      {tier.userLimit && (
                        <p className="text-xs text-slate-500 mt-1">Up to {tier.userLimit} user{tier.userLimit > 1 ? 's' : ''}</p>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400 mt-3">
                  Prices in ZAR. May vary — verify on the vendor's website.
                </p>
              </div>
            )}

            {/* Features */}
            {vendor.features.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Features</h2>
                <div className="grid sm:grid-cols-2 gap-2">
                  {vendor.features.map(({ feature, available }) => (
                    <div key={feature.id} className="flex items-center gap-2 text-sm">
                      {available
                        ? <Check size={14} className="text-green-500 flex-shrink-0" />
                        : <X size={14} className="text-red-400 flex-shrink-0" />
                      }
                      <span className={available ? 'text-slate-700' : 'text-slate-400'}>{feature.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Comparisons */}
            {vendor.comparisonsA.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">How {vendor.name} compares</h2>
                <div className="space-y-2">
                  {vendor.comparisonsA.map((comp) => (
                    <Link
                      key={comp.id}
                      href={`/compare/${comp.slug}`}
                      className="block bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-blue-300 hover:shadow-sm transition-all text-sm font-medium text-slate-800 hover:text-blue-600"
                    >
                      {vendor.name} vs {comp.vendorB.name} →
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Alternatives */}
            {vendor.alternativesOf.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Alternatives to {vendor.name}</h2>
                <div className="space-y-2">
                  {vendor.alternativesOf.map((alt) => (
                    <Link
                      key={alt.id}
                      href={`/alternatives/${alt.slug}`}
                      className="block bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-blue-300 hover:shadow-sm transition-all text-sm font-medium text-slate-800 hover:text-blue-600"
                    >
                      {alt.alternativeTo.name} as an alternative to {vendor.name} →
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {vendor.faqs.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {vendor.faqs.map((faq) => (
                    <div key={faq.id} className="bg-white border border-slate-200 rounded-xl p-5">
                      <h3 className="font-semibold text-slate-900 mb-2">{faq.question}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="mt-8 lg:mt-0 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="font-bold text-slate-900">Quick facts</h3>
              <dl className="space-y-2 text-sm">
                {vendor.priceFrom && (
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Starting from</dt>
                    <dd className="font-medium text-slate-900">{formatZAR(vendor.priceFrom)}/mo</dd>
                  </div>
                )}
                {vendor.pricingModel && (
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Pricing model</dt>
                    <dd className="font-medium text-slate-900 capitalize">{vendor.pricingModel}</dd>
                  </div>
                )}
                {vendor.trialDays && (
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Free trial</dt>
                    <dd className="font-medium text-green-700">{vendor.trialDays} days</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-slate-500">SA hosted</dt>
                  <dd className={vendor.saHosted ? 'font-medium text-green-700' : 'text-slate-400'}>
                    {vendor.saHosted ? 'Yes' : 'No'}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Mobile app</dt>
                  <dd className={vendor.mobileApp ? 'font-medium text-green-700' : 'text-slate-400'}>
                    {vendor.mobileApp ? 'Yes' : 'No'}
                  </dd>
                </div>
              </dl>
              {affiliateUrl && (
                <a
                  href={affiliateUrl}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm text-center px-4 py-2.5 rounded-lg transition-colors mt-4"
                >
                  Visit {vendor.name} →
                </a>
              )}
            </div>
            <LeadForm
              type="demo"
              source={`/vendors/${slug}`}
              vendorId={vendor.id}
              title="Book a demo or get a quote"
              description="We'll connect you with the right contact at the vendor."
            />
            <p className="text-xs text-slate-400 text-center">
              This page may contain affiliate links.{' '}
              <Link href="/affiliate-disclosure" className="underline">Learn more</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
