import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Terms of Use',
  path: '/terms',
  noIndex: true,
})

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span>Terms of Use</span>
      </nav>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Terms of Use</h1>
      <div className="prose">
        <p>
          By using OpsStack SA, you agree to the following terms. If you do not agree, please
          do not use our website.
        </p>
        <h2>Use of content</h2>
        <p>
          All content on OpsStack SA is for informational purposes only. We make reasonable efforts
          to keep information accurate but do not guarantee its completeness or currency. Verify
          pricing and features directly with vendors before making purchasing decisions.
        </p>
        <h2>Affiliate links</h2>
        <p>
          Some links on this site are affiliate links. We may earn a commission when you make a
          purchase via these links. See our{' '}
          <Link href="/affiliate-disclosure" className="text-blue-600">Affiliate Disclosure</Link>.
        </p>
        <h2>No professional advice</h2>
        <p>
          Content on OpsStack SA is general in nature and does not constitute professional advice.
          Consult qualified professionals before making business decisions.
        </p>
        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of the Republic of South Africa.
        </p>
        <h2>Contact</h2>
        <p>
          <a href="mailto:legal@opsstacksa.co.za" className="text-blue-600">legal@opsstacksa.co.za</a>
        </p>
        <p className="text-sm text-slate-400">Last updated: March 2024</p>
      </div>
    </div>
  )
}
