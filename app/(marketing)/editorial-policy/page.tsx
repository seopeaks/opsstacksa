import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Editorial Policy',
  path: '/editorial-policy',
})

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span>Editorial Policy</span>
      </nav>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Editorial Policy</h1>
      <div className="prose">
        <p>
          OpsStack SA maintains strict editorial independence. Our content is produced to help
          South African business owners make better software decisions — not to serve vendor interests.
        </p>
        <h2>Our principles</h2>
        <ul>
          <li>All recommendations are based on independent research and testing</li>
          <li>Sponsored and paid content is clearly labelled</li>
          <li>We disclose affiliate relationships transparently</li>
          <li>We do not accept payment to alter review scores or editorial rankings</li>
          <li>Content is reviewed for accuracy before publication</li>
        </ul>
        <h2>Corrections</h2>
        <p>
          If you spot an error, contact{' '}
          <a href="mailto:editorial@opsstacksa.co.za" className="text-blue-600">editorial@opsstacksa.co.za</a>.
          We correct factual errors promptly.
        </p>
        <p className="text-sm text-slate-400">Last updated: March 2024</p>
      </div>
    </div>
  )
}
