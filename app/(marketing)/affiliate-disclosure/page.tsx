import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Affiliate Disclosure',
  description: 'OpsStack SA affiliate disclosure — how we earn revenue and maintain editorial independence.',
  path: '/affiliate-disclosure',
})

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span>Affiliate Disclosure</span>
      </nav>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Affiliate Disclosure</h1>
      <div className="prose">
        <p>
          OpsStack SA participates in affiliate marketing programmes. This means that when you click on
          certain links on our website and make a purchase or sign up for a service, we may earn a
          commission or referral fee at no additional cost to you.
        </p>
        <h2>What this means for you</h2>
        <ul>
          <li>Affiliate links are clearly marked or disclosed on pages where applicable.</li>
          <li>Our editorial reviews and recommendations are <strong>not influenced by affiliate relationships</strong>.</li>
          <li>We only recommend software that we believe provides genuine value to South African businesses.</li>
          <li>Prices and features are researched independently and updated regularly.</li>
        </ul>
        <h2>How we make money</h2>
        <p>
          OpsStack SA generates revenue through:
        </p>
        <ul>
          <li>Affiliate commissions when you sign up for a tool via our links</li>
          <li>Sponsored placements (clearly marked as "Sponsored")</li>
          <li>Lead generation for software vendors</li>
        </ul>
        <h2>Our commitment</h2>
        <p>
          We are committed to transparency. If a vendor has sponsored content or paid placement on our
          platform, this is always indicated with a "Sponsored" or "Featured" label. Our organic
          rankings and reviews are based solely on our independent assessment.
        </p>
        <p>
          If you have questions about our affiliate relationships, contact us at{' '}
          <a href="mailto:hello@opsstacksa.co.za" className="text-blue-600">hello@opsstacksa.co.za</a>.
        </p>
        <p className="text-sm text-slate-400">Last updated: March 2024</p>
      </div>
    </div>
  )
}
