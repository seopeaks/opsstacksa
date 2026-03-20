import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Review Methodology — How We Rate Software',
  description: 'How OpsStack SA researches, tests and rates software for South African businesses.',
  path: '/review-methodology',
})

export default function ReviewMethodologyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span>Review Methodology</span>
      </nav>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Review Methodology</h1>
      <div className="prose">
        <p>
          OpsStack SA reviews are designed to help South African business owners make informed
          software decisions. Here's how we evaluate every tool on our platform.
        </p>
        <h2>What we evaluate</h2>
        <ul>
          <li><strong>Features:</strong> Core functionality relevant to SA SMEs</li>
          <li><strong>Pricing:</strong> ZAR pricing, value for money, hidden costs</li>
          <li><strong>SA Suitability:</strong> SARS compliance, Rand support, SA hosting</li>
          <li><strong>Ease of use:</strong> Onboarding, support quality, learning curve</li>
          <li><strong>Integrations:</strong> Compatibility with other SA tools</li>
          <li><strong>Support:</strong> SA business hours support availability</li>
        </ul>
        <h2>Rating system</h2>
        <p>
          We rate software on a 1–5 scale. Scores reflect our independent assessment
          and are not influenced by commercial relationships with vendors.
        </p>
        <h2>Independence</h2>
        <p>
          Reviews are written by the OpsStack SA editorial team. Vendors cannot pay to improve
          their review score. Sponsored placements are clearly marked and separate from editorial content.
        </p>
        <h2>Updates</h2>
        <p>
          We review and update ratings when vendors release significant updates, pricing changes,
          or when we receive substantial user feedback.
        </p>
        <p className="text-sm text-slate-400">Last updated: March 2024</p>
      </div>
    </div>
  )
}
