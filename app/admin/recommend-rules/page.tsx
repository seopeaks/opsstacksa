import { prisma } from '@/lib/prisma'
import { RecommendRulesClient } from './RecommendRulesClient'

export default async function RecommendRulesPage() {
  const [rules, categories, industries] = await Promise.all([
    prisma.recommendRule.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.category.findMany({ orderBy: { name: 'asc' }, select: { id: true, name: true } }),
    prisma.industry.findMany({ orderBy: { name: 'asc' }, select: { id: true, name: true } }),
  ])

  return <RecommendRulesClient rules={rules} categories={categories} industries={industries} />
}
