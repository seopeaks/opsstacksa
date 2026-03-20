import type { Metadata } from 'next'
import { buildMeta } from '@/lib/seo'
import { RecommendQuiz } from '@/components/recommendation/RecommendQuiz'

export const metadata: Metadata = buildMeta({
  title: 'Software Recommendation Engine — Find Your SA Business Stack',
  description: 'Answer 7 quick questions and get a personalised software recommendation for your South African business. Free, no sign-up required.',
  path: '/recommend',
})

export default function RecommendPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Find your perfect software stack
          </h1>
          <p className="text-slate-500 text-lg">
            Answer a few questions and we'll recommend the right tools for your South African business.
          </p>
        </div>
        <RecommendQuiz />
      </div>
    </div>
  )
}
