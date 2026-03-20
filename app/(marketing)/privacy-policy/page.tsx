import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Privacy Policy',
  description: 'OpsStack SA privacy policy — POPIA compliant data handling for South African users.',
  path: '/privacy-policy',
  noIndex: true,
})

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link> / <span>Privacy Policy</span>
      </nav>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Privacy Policy</h1>
      <div className="prose">
        <p>
          OpsStack SA is committed to protecting your personal information in accordance with the
          Protection of Personal Information Act (POPIA) of South Africa.
        </p>
        <h2>Information we collect</h2>
        <ul>
          <li>Contact information (name, email, phone) when you submit a form</li>
          <li>Usage data via cookies and analytics (only with consent)</li>
          <li>Business information you voluntarily provide</li>
        </ul>
        <h2>How we use your information</h2>
        <ul>
          <li>To respond to your enquiries and provide recommendations</li>
          <li>To connect you with relevant software vendors (only with consent)</li>
          <li>To improve our website and services</li>
          <li>We do not sell your personal information to third parties</li>
        </ul>
        <h2>Your rights under POPIA</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access the personal information we hold about you</li>
          <li>Request correction of inaccurate information</li>
          <li>Request deletion of your data</li>
          <li>Withdraw consent at any time</li>
          <li>Lodge a complaint with the Information Regulator of South Africa</li>
        </ul>
        <h2>Cookies</h2>
        <p>
          We use cookies for analytics (Google Analytics 4) and to remember your consent preferences.
          You can decline cookies via our consent banner. Essential cookies required for site
          functionality cannot be disabled.
        </p>
        <h2>Data retention</h2>
        <p>
          We retain personal information only as long as necessary for the purpose it was collected,
          or as required by law.
        </p>
        <h2>Contact</h2>
        <p>
          For any privacy-related queries, contact our Information Officer at{' '}
          <a href="mailto:privacy@opsstacksa.co.za" className="text-blue-600">privacy@opsstacksa.co.za</a>.
        </p>
        <p className="text-sm text-slate-400">Last updated: March 2024</p>
      </div>
    </div>
  )
}
