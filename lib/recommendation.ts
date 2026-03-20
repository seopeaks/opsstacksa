import { prisma } from './prisma'

export interface RecommendInput {
  industry?: string    // industry slug
  staffCount?: number
  budget?: number      // ZAR per month
  city?: string
  requiredFeatures?: string[]
  existingTools?: string[]
  selfSetup?: boolean
}

export interface RecommendedStack {
  vendors: RecommendedVendor[]
  totalCostMin: number
  totalCostMax: number
  setupHelp: boolean
}

export interface RecommendedVendor {
  id: string
  name: string
  slug: string
  tagline: string | null
  logoUrl: string | null
  priceFrom: number | null
  affiliateUrl: string | null
  pricingModel: string | null
  category: string
  whyItFits: string
  score: number
}

export async function getRecommendations(input: RecommendInput): Promise<RecommendedVendor[]> {
  const { industry, staffCount, budget, requiredFeatures, selfSetup } = input

  // Build where clause
  const where: Record<string, unknown> = { published: true }

  if (selfSetup !== undefined) {
    where.selfSetup = selfSetup
  }

  // Budget filter — allow vendors up to 3x budget
  if (budget) {
    where.priceFrom = { lte: budget * 3 }
  }

  const vendors = await prisma.vendor.findMany({
    where,
    include: {
      categories: { include: { category: true }, where: { primary: true } },
      industries: { include: { industry: true } },
      features: { include: { feature: true } },
    },
    take: 50,
  })

  // Score each vendor
  const scored = vendors.map((v) => {
    let score = 0

    // Industry match
    if (industry) {
      const match = v.industries.find((i) => i.industry.slug === industry)
      if (match) score += 30
    }

    // Budget fit
    if (budget && v.priceFrom) {
      if (v.priceFrom <= budget) score += 20
      else if (v.priceFrom <= budget * 1.5) score += 10
    }

    // Staff size scoring
    if (staffCount) {
      if (staffCount <= 5 && v.pricingModel === 'subscription') score += 10
      if (staffCount > 20 && v.apiAvailable) score += 10
    }

    // Feature match
    if (requiredFeatures && requiredFeatures.length) {
      const vendorFeatures = v.features.map((f) => f.feature.slug)
      const matched = requiredFeatures.filter((f) => vendorFeatures.includes(f))
      score += matched.length * 15
    }

    // Boosts
    if (v.featured) score += 5
    if (v.verified) score += 5
    if (v.saHosted) score += 5
    if (v.rating) score += v.rating * 2

    const primaryCategory = v.categories[0]?.category

    const whyItFits = buildWhyItFits(v, industry, budget, staffCount)

    return {
      id: v.id,
      name: v.name,
      slug: v.slug,
      tagline: v.tagline,
      logoUrl: v.logoUrl,
      priceFrom: v.priceFrom,
      affiliateUrl: v.affiliateUrl,
      pricingModel: v.pricingModel,
      category: primaryCategory?.name ?? 'Software',
      whyItFits,
      score,
    }
  })

  return scored.sort((a, b) => b.score - a.score).slice(0, 9)
}

function buildWhyItFits(
  v: { name: string; priceFrom: number | null; saHosted: boolean; mobileApp: boolean; selfSetup: boolean },
  industry?: string,
  budget?: number,
  staffCount?: number
): string {
  const reasons: string[] = []

  if (v.priceFrom && budget && v.priceFrom <= budget) {
    reasons.push(`fits your R${budget}/mo budget`)
  }
  if (v.saHosted) reasons.push('SA-hosted data')
  if (v.mobileApp) reasons.push('mobile app included')
  if (v.selfSetup) reasons.push('easy self-setup')
  if (industry) reasons.push(`popular with ${industry.replace(/-/g, ' ')} businesses`)

  return reasons.length
    ? `${v.name} is a strong match — ${reasons.join(', ')}.`
    : `${v.name} is a highly-rated option for South African SMEs.`
}
