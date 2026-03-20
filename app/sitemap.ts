import type { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { absoluteUrl } from '@/lib/utils'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const [vendors, categories, industries, cities, guides, comparisons, alternatives, bestFor, cityPages] =
    await Promise.all([
      prisma.vendor.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.category.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.industry.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.city.findMany({ where: { published: true }, select: { slug: true } }),
      prisma.guide.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.comparisonPage.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.alternativePage.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.bestForPage.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.cityPage.findMany({ where: { published: true }, select: { slug: true, updatedAt: true }, take: 500 }),
    ])

  const staticPages = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: absoluteUrl('/categories'), lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: absoluteUrl('/industries'), lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: absoluteUrl('/compare'), lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: absoluteUrl('/guides'), lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: absoluteUrl('/recommend'), lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: absoluteUrl('/alternatives'), lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 },
  ]

  return [
    ...staticPages,
    ...vendors.map((v) => ({
      url: absoluteUrl(`/vendors/${v.slug}`),
      lastModified: v.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...categories.map((c) => ({
      url: absoluteUrl(`/categories/${c.slug}`),
      lastModified: c.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    ...industries.map((i) => ({
      url: absoluteUrl(`/industries/${i.slug}`),
      lastModified: i.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...guides.map((g) => ({
      url: absoluteUrl(`/guides/${g.slug}`),
      lastModified: g.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...comparisons.map((c) => ({
      url: absoluteUrl(`/compare/${c.slug}`),
      lastModified: c.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
    ...alternatives.map((a) => ({
      url: absoluteUrl(`/alternatives/${a.slug}`),
      lastModified: a.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...bestFor.map((b) => ({
      url: absoluteUrl(`/best-for/${b.slug}`),
      lastModified: b.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
    ...cityPages.map((cp) => ({
      url: absoluteUrl(`/cities/${cp.slug}`),
      lastModified: cp.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
