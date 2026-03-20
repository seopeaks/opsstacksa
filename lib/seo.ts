import type { Metadata } from 'next'
import { absoluteUrl } from './utils'

const defaultMeta = {
  siteName: 'OpsStack SA',
  siteDesc:
    'Compare and choose the best operational software for your South African business. Accounting, payroll, POS, CRM, and more.',
  twitterHandle: '@opsstacksa',
}

export function buildMeta({
  title,
  description,
  path,
  image,
  noIndex,
}: {
  title?: string
  description?: string
  path?: string
  image?: string
  noIndex?: boolean
}): Metadata {
  const fullTitle = title
    ? `${title} | OpsStack SA`
    : 'OpsStack SA — SA Business Software Comparison'
  const desc = description ?? defaultMeta.siteDesc
  const url = path ? absoluteUrl(path) : absoluteUrl('/')

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(absoluteUrl('/')),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: defaultMeta.siteName,
      locale: 'en_ZA',
      type: 'website',
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      ...(image ? { images: [image] } : {}),
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  }
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  }
}

export function buildFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function buildSoftwareSchema(vendor: {
  name: string
  description?: string | null
  url?: string | null
  rating?: number | null
  reviewCount?: number
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: vendor.name,
    description: vendor.description,
    url: vendor.url,
    applicationCategory: 'BusinessApplication',
    ...(vendor.rating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: vendor.rating,
            reviewCount: vendor.reviewCount ?? 0,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  }
}
