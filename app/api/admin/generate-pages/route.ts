import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/utils'

type PageType = 'city-category' | 'comparison' | 'alternative' | 'best-for'

export async function POST(req: Request) {
  try {
    const { type }: { type: PageType } = await req.json()

    let created = 0
    let skipped = 0

    if (type === 'city-category') {
      const cities = await prisma.city.findMany({ where: { published: true } })
      const categories = await prisma.category.findMany({ where: { published: true } })

      for (const city of cities) {
        for (const category of categories) {
          const slug = `${city.slug}-${category.slug}`
          const existing = await prisma.cityPage.findUnique({ where: { slug } })
          if (existing) { skipped++; continue }

          await prisma.cityPage.create({
            data: {
              cityId: city.id,
              categoryId: category.id,
              slug,
              h1: `Best ${category.name} Software in ${city.name}`,
              metaTitle: `Best ${category.name} in ${city.name} — South Africa`,
              metaDesc: `Compare the top ${category.name.toLowerCase()} tools available in ${city.name}. ZAR pricing, local support, and expert reviews.`,
            },
          })
          created++
        }
      }
    }

    if (type === 'comparison') {
      const vendors = await prisma.vendor.findMany({
        where: { published: true },
        include: { categories: { where: { primary: true } } },
      })

      // Group vendors by primary category
      const byCategory = new Map<string, typeof vendors>()
      for (const vendor of vendors) {
        const catId = vendor.categories[0]?.categoryId
        if (!catId) continue
        if (!byCategory.has(catId)) byCategory.set(catId, [])
        byCategory.get(catId)!.push(vendor)
      }

      for (const [catId, catVendors] of byCategory) {
        // Compare top 5 pairs per category
        const top = catVendors.slice(0, 5)
        for (let i = 0; i < top.length; i++) {
          for (let j = i + 1; j < top.length; j++) {
            const a = top[i]
            const b = top[j]
            const slug = `${a.slug}-vs-${b.slug}`
            const existing = await prisma.comparisonPage.findUnique({ where: { slug } })
            if (existing) { skipped++; continue }
            await prisma.comparisonPage.create({
              data: {
                slug,
                vendorAId: a.id,
                vendorBId: b.id,
                categoryId: catId,
                metaTitle: `${a.name} vs ${b.name} — Which is Better for SA Businesses?`,
                metaDesc: `Compare ${a.name} and ${b.name} side-by-side. Pricing, features, and our expert verdict for South African businesses.`,
              },
            })
            created++
          }
        }
      }
    }

    if (type === 'alternative') {
      const vendors = await prisma.vendor.findMany({
        where: { published: true },
        include: { categories: { where: { primary: true } } },
      })

      const byCategory = new Map<string, typeof vendors>()
      for (const vendor of vendors) {
        const catId = vendor.categories[0]?.categoryId
        if (!catId) continue
        if (!byCategory.has(catId)) byCategory.set(catId, [])
        byCategory.get(catId)!.push(vendor)
      }

      for (const catVendors of byCategory.values()) {
        const top = catVendors.slice(0, 4)
        for (const main of top) {
          for (const alt of top) {
            if (main.id === alt.id) continue
            const slug = `${alt.slug}-alternative-to-${main.slug}`
            const existing = await prisma.alternativePage.findUnique({ where: { slug } })
            if (existing) { skipped++; continue }
            await prisma.alternativePage.create({
              data: {
                slug,
                alternativeOfId: main.id,
                alternativeToId: alt.id,
                metaTitle: `${alt.name} as an Alternative to ${main.name} — SA Review`,
                metaDesc: `Is ${alt.name} a good alternative to ${main.name} for South African businesses? Read our comparison and find out.`,
              },
            })
            created++
          }
        }
      }
    }

    if (type === 'best-for') {
      const useCases = [
        { useCase: 'small-business', label: 'Small Businesses' },
        { useCase: 'sole-trader', label: 'Sole Traders' },
        { useCase: 'growing-team', label: 'Growing Teams' },
        { useCase: 'enterprise', label: 'Enterprise' },
      ]
      const categories = await prisma.category.findMany({ where: { published: true } })

      for (const cat of categories) {
        for (const uc of useCases) {
          const slug = `best-${cat.slug}-for-${uc.useCase}`
          const existing = await prisma.bestForPage.findUnique({ where: { slug } })
          if (existing) { skipped++; continue }
          await prisma.bestForPage.create({
            data: {
              slug,
              title: `Best ${cat.name} for ${uc.label} in South Africa`,
              categoryId: cat.id,
              useCase: uc.useCase,
              metaTitle: `Best ${cat.name} for ${uc.label} in South Africa (${new Date().getFullYear()})`,
              metaDesc: `Find the best ${cat.name.toLowerCase()} software for ${uc.label.toLowerCase()} in South Africa. Honest reviews, ZAR pricing, and expert picks.`,
            },
          })
          created++
        }
      }
    }

    return NextResponse.json({ created, skipped })
  } catch (err) {
    console.error('Page generation error:', err)
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 })
  }
}
