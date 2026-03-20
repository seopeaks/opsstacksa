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
  const alt = await prisma.alternativePage.findUnique({
    where: { slug },
    include: { alternativeOf: true, alternativeTo: true },
  })
  if (!alt) return {}
  return buildMeta({
    title: alt.metaTitle ?? `${alt.alternativeTo.name} — Alternative to ${alt.alternativeOf.name}`,
    description: alt.metaDesc ?? `Is ${alt.alternativeTo.name} a good alternative to ${alt.alternativeOf.name} for South African businesses? Read our comparison.`,
    path: `/alternatives/${slug}`,
  })
}

export async function generateStaticParams() {
  const pages = await prisma.alternativePage.findMany({ where: { published: true }, select: { slug: true } })
  return pages.map((p) => ({ slug: p.slug }))
}

export default async function AlternativePageRoute({ params }: Props) {
  const { slug } = await params

  const alt = await prisma.alternativePage.findUnique({
    where: { slug, published: true },
    include: {
      alternativeOf: {
        include: {
          pricingTiers: { orderBy: { price: 'asc' }, take: 1 },
          categories: { include: { category: true }, where: { primary: true } },
        },
      },
      alternativeTo: {
        include: {
          pricingTiers: { orderBy: { price: 'asc' }, take: 1 },
          categories: { include: { category: true }, where: { primary: true } },
        },
      },
    },
  })

  if (!alt) notFound()

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Alternatives', url: '/alternatives' },
    { name: `${alt.alternativeTo.name} vs ${alt.alternativeOf.name}`, url: `/alternatives/${slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            {' / '}
            <Link href="/alternatives" className="hover:text-blue-600">Alternatives</Link>
            {' / '}
            <span className="text-slate-900">{alt.alternativeTo.name} alternative to {alt.alternativeOf.name}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            {alt.alternativeTo.name}: The Best Alternative to {alt.alternativeOf.name} for SA Businesses
          </h1>
          {alt.intro && <p className="text-lg text-slate-500 max-w-2xl">{alt.intro}</p>}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            Why consider {alt.alternativeTo.name} instead of {alt.alternativeOf.name}?
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <VendorCard vendor={alt.alternativeOf} />
            <VendorCard vendor={alt.alternativeTo} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="font-bold text-slate-900 mb-3">Related links</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href={`/vendors/${alt.alternativeOf.slug}`} className="text-blue-600 hover:underline">
                Full review: {alt.alternativeOf.name} →
              </Link>
            </li>
            <li>
              <Link href={`/vendors/${alt.alternativeTo.slug}`} className="text-blue-600 hover:underline">
                Full review: {alt.alternativeTo.name} →
              </Link>
            </li>
            <li>
              <Link href="/alternatives" className="text-blue-600 hover:underline">
                All alternatives →
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
