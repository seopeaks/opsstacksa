import Link from 'next/link'
import { ArrowRight, CheckCircle, Star, TrendingUp, Shield, Zap } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'OpsStack SA — Compare Business Software for South African SMEs',
  description:
    'Find and compare the best accounting, payroll, POS, CRM and operational software for your South African business. Free, unbiased recommendations.',
}

const categories = [
  { name: 'Accounting', slug: 'accounting', icon: '📊', count: 12 },
  { name: 'Payroll', slug: 'payroll', icon: '💰', count: 8 },
  { name: 'POS Systems', slug: 'pos', icon: '🏪', count: 14 },
  { name: 'CRM', slug: 'crm', icon: '👥', count: 10 },
  { name: 'Booking Software', slug: 'booking-software', icon: '📅', count: 9 },
  { name: 'Job Card Software', slug: 'job-card-software', icon: '🔧', count: 6 },
  { name: 'Website Hosting', slug: 'website-hosting', icon: '🌐', count: 11 },
  { name: 'Payment Gateways', slug: 'payment-gateways', icon: '💳', count: 7 },
  { name: 'Business Fibre', slug: 'business-fibre', icon: '📡', count: 8 },
  { name: 'CCTV / Security', slug: 'cctv-security', icon: '🔒', count: 6 },
]

const industries = [
  { name: 'Bike Shops', slug: 'bike-shops', icon: '🚲' },
  { name: 'Auto Repair', slug: 'auto-repair', icon: '🔧' },
  { name: 'Electricians', slug: 'electricians', icon: '⚡' },
  { name: 'Plumbers', slug: 'plumbers', icon: '🔩' },
  { name: 'Salons', slug: 'salons', icon: '✂️' },
  { name: 'Coffee Shops', slug: 'coffee-shops', icon: '☕' },
  { name: 'Boutiques', slug: 'boutiques', icon: '👗' },
  { name: 'Clinics', slug: 'clinics', icon: '🏥' },
  { name: 'Logistics', slug: 'logistics-companies', icon: '🚛' },
  { name: 'Solar Installers', slug: 'solar-installers', icon: '☀️' },
]

const trustSignals = [
  { icon: <Shield size={20} />, text: 'POPIA Compliant' },
  { icon: <Star size={20} />, text: 'Unbiased Reviews' },
  { icon: <TrendingUp size={20} />, text: 'SA-Focused' },
  { icon: <CheckCircle size={20} />, text: 'Free to Use' },
]

const featuredGuides = [
  { title: 'Best Accounting Software for SA Small Businesses 2024', href: '/guides/best-accounting-software-south-africa', cat: 'Accounting' },
  { title: 'How to Choose a POS System for Your South African Restaurant', href: '/guides/choose-pos-system-south-africa-restaurant', cat: 'POS' },
  { title: 'Payroll Software Compliance Guide: SARS & UIF for SA Businesses', href: '/guides/payroll-software-sars-uif-south-africa', cat: 'Payroll' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/30 border border-blue-400/40 text-blue-100 text-sm px-3 py-1 rounded-full mb-6">
              <Zap size={14} />
              Built for South African businesses
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Find the right software for your SA business
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl">
              Compare accounting, payroll, POS, CRM and more. Get personalised recommendations
              based on your industry, budget and team size — no spam, no sales calls.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/recommend"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Get My Recommendation <ArrowRight size={16} />
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-medium px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {trustSignals.map((s) => (
              <div key={s.text} className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                <span className="text-blue-600">{s.icon}</span>
                {s.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Browse by category</h2>
            <p className="text-slate-500 mt-1">Compare software across 10 essential business categories</p>
          </div>
          <Link href="/categories" className="text-blue-600 hover:text-blue-700 text-sm font-medium hidden md:block">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="text-2xl mb-2">{cat.icon}</div>
              <p className="font-semibold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                {cat.name}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{cat.count} tools</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Browse by industry</h2>
            <p className="text-slate-500 mt-1">Tailored software stacks for your type of business</p>
          </div>
          <Link href="/industries" className="text-blue-600 hover:text-blue-700 text-sm font-medium hidden md:block">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-3 hover:border-blue-300 hover:shadow-md transition-all"
            >
              <span className="text-xl">{ind.icon}</span>
              <span className="font-medium text-sm text-slate-800 group-hover:text-blue-600 transition-colors">
                {ind.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recommendation CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Not sure where to start? Get a personalised recommendation.
            </h2>
            <p className="text-blue-100 mb-6">
              Answer 7 quick questions about your business and we'll suggest the best software
              stack — with pricing, pros and cons for each tool.
            </p>
            <ul className="space-y-2 mb-8">
              {[
                'Tailored to your industry and team size',
                'ZAR pricing, SA-supported tools only',
                'No sign-up required, completely free',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-blue-100">
                  <CheckCircle size={16} className="text-blue-300 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/recommend"
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Start the quiz <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Guides */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Buying guides</h2>
            <p className="text-slate-500 mt-1">Expert guidance for South African business owners</p>
          </div>
          <Link href="/guides" className="text-blue-600 hover:text-blue-700 text-sm font-medium hidden md:block">
            View all →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {featuredGuides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md hover:border-blue-200 transition-all"
            >
              <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded mb-3">
                {g.cat}
              </span>
              <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                {g.title}
              </h3>
              <p className="text-blue-600 text-sm mt-3 font-medium">Read guide →</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
