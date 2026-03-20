import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Check, X, ExternalLink } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { buildMeta, buildBreadcrumbSchema } from '@/lib/seo'
import { formatZAR } from '@/lib/utils'
import { LeadForm } from '@/components/ui/LeadForm'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const comp = await prisma.comparisonPage.findUnique({
    where: { slug },
    include: { vendorA: true, vendorB: true },
  })
  if (!comp) return {}
  return buildMeta({
    title: comp.metaTitle ?? `${comp.vendorA.name} vs ${comp.vendorB.name} — Which is Better for SA Businesses?`,
    description: comp.metaDesc ?? `Compare ${comp.vendorA.name} and ${comp.vendorB.name} side-by-side. Pricing, features, and expert verdict for South African businesses.`,
    path: `/compare/${slug}`,
  })
}

export async function generateStaticParams() {
  const pages = await prisma.comparisonPage.findMany({ where: { published: true }, select: { slug: true } })
  return pages.map((p) => ({ slug: p.slug }))
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params

  const comparison = await prisma.comparisonPage.findUnique({
    where: { slug, published: true },
    include: {
      vendorA: {
        include: {
          features: { include: { feature: true } },
          pricingTiers: { orderBy: { price: 'asc' }, take: 1 },
        },
      },
      vendorB: {
        include: {
          features: { include: { feature: true } },
          pricingTiers: { orderBy: { price: 'asc' }, take: 1 },
        },
      },
      category: true,
    },
  })

  if (!comparison) notFound()

  const { vendorA, vendorB } = comparison

  const allFeatureIds = new Set([
    ...vendorA.features.map((f) => f.featureId),
    ...vendorB.features.map((f) => f.featureId),
  ])

  const featureMap = new Map(
    [...vendorA.features, ...vendorB.features].map((f) => [f.featureId, f.feature.name])
  )

  const vendorAFeatures = new Set(
    vendorA.features.filter((f) => f.available).map((f) => f.featureId)
  )
  const vendorBFeatures = new Set(
    vendorB.features.filter((f) => f.available).map((f) => f.featureId)
  )

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Compare', url: '/compare' },
    { name: `${vendorA.name} vs ${vendorB.name}`, url: `/compare/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {' / '}
            <Link href="/compare" className="hover:text-blue-600">Compare</Link>
            {' / '}
            <span className="text-slate-900">{vendorA.name} vs {vendorB.name}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            {vendorA.name} vs {vendorB.name}
          </h1>
          <p className="text-slate-500 max-w-2xl">
            {comparison.intro ?? `A side-by-side comparison of ${vendorA.name} and ${vendorB.name} for South African businesses.`}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header comparison */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[vendorA, vendorB].map((vendor) => (
            <div key={vendor.id} className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center text-2xl mx-auto mb-3">
                {vendor.name.charAt(0)}
              </div>
              <h2 className="font-bold text-slate-900 text-lg">{vendor.name}</h2>
              {vendor.tagline && <p className="text-sm text-slate-500 mt-1">{vendor.tagline}</p>}
              {vendor.priceFrom && (
                <p className="text-sm font-semibold text-slate-700 mt-2">
                  From {formatZAR(vendor.priceFrom)}/mo
                </p>
              )}
              {vendor.rating && (
                <p className="text-sm text-amber-600 mt-1">★ {vendor.rating.toFixed(1)}/5</p>
              )}
              {vendor.affiliateUrl && (
                <a
                  href={vendor.affiliateUrl}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Visit site <ExternalLink size={12} />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Verdict */}
        {comparison.verdict && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h2 className="font-bold text-blue-900 mb-2">Our Verdict</h2>
            <p className="text-blue-800 leading-relaxed">{comparison.verdict}</p>
          </div>
        )}

        {/* Pricing comparison */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mb-6">
          <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200">
            <div className="p-4 font-semibold text-slate-700">Pricing</div>
            <div className="p-4 font-semibold text-slate-900 text-center">{vendorA.name}</div>
            <div className="p-4 font-semibold text-slate-900 text-center">{vendorB.name}</div>
          </div>
          {[
            ['Starting price', vendorA.priceFrom ? formatZAR(vendorA.priceFrom) + '/mo' : '—', vendorB.priceFrom ? formatZAR(vendorB.priceFrom) + '/mo' : '—'],
            ['Pricing model', vendorA.pricingModel ?? '—', vendorB.pricingModel ?? '—'],
            ['Free trial', vendorA.trialDays ? `${vendorA.trialDays} days` : 'No', vendorB.trialDays ? `${vendorB.trialDays} days` : 'No'],
          ].map(([label, a, b]) => (
            <div key={label} className="grid grid-cols-3 border-b border-slate-100 last:border-0">
              <div className="p-4 text-sm text-slate-600">{label}</div>
              <div className="p-4 text-sm font-medium text-slate-900 text-center">{a}</div>
              <div className="p-4 text-sm font-medium text-slate-900 text-center">{b}</div>
            </div>
          ))}
        </div>

        {/* Feature comparison */}
        {allFeatureIds.size > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mb-8">
            <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200">
              <div className="p-4 font-semibold text-slate-700">Features</div>
              <div className="p-4 font-semibold text-slate-900 text-center">{vendorA.name}</div>
              <div className="p-4 font-semibold text-slate-900 text-center">{vendorB.name}</div>
            </div>
            {Array.from(allFeatureIds).map((featureId) => (
              <div key={featureId} className="grid grid-cols-3 border-b border-slate-100 last:border-0">
                <div className="p-3 text-sm text-slate-600">{featureMap.get(featureId)}</div>
                <div className="p-3 text-center">
                  {vendorAFeatures.has(featureId)
                    ? <Check size={16} className="text-green-500 mx-auto" />
                    : <X size={16} className="text-slate-300 mx-auto" />
                  }
                </div>
                <div className="p-3 text-center">
                  {vendorBFeatures.has(featureId)
                    ? <Check size={16} className="text-green-500 mx-auto" />
                    : <X size={16} className="text-slate-300 mx-auto" />
                  }
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <LeadForm
            type="demo"
            source={`/compare/${slug}`}
            title="Still not sure which to pick?"
            description="Tell us about your business and we'll recommend the right fit."
          />
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="font-bold text-slate-900 mb-3">Related comparisons</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/compare" className="text-blue-600 hover:underline">View all comparisons →</Link></li>
              {comparison.category && (
                <li>
                  <Link href={`/categories/${comparison.category.slug}`} className="text-blue-600 hover:underline">
                    All {comparison.category.name} tools →
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
