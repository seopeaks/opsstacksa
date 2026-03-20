import Link from 'next/link'
import type { Metadata } from 'next'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Software by Industry — South African Business Types',
  description: 'Find the best software stack for your specific industry in South Africa. Recommendations for bike shops, salons, restaurants, clinics and more.',
  path: '/industries',
})

const industries = [
  { name: 'Bike Shops', slug: 'bike-shops', icon: '🚲', desc: 'POS, job cards, parts inventory and booking software for bicycle workshops.' },
  { name: 'Auto Repair Workshops', slug: 'auto-repair', icon: '🔧', desc: 'Job card management, invoicing, and parts tracking for motor workshops.' },
  { name: 'Electricians', slug: 'electricians', icon: '⚡', desc: 'Field service, quoting, job scheduling and compliance for electricians.' },
  { name: 'Plumbers', slug: 'plumbers', icon: '🔩', desc: 'Field service management, invoicing, and scheduling for plumbing businesses.' },
  { name: 'Hair Salons', slug: 'salons', icon: '✂️', desc: 'Appointment booking, POS, and staff management for beauty salons.' },
  { name: 'Coffee Shops & Cafes', slug: 'coffee-shops', icon: '☕', desc: 'POS, inventory, loyalty programs and ordering systems for cafes.' },
  { name: 'Boutiques & Retail', slug: 'boutiques', icon: '👗', desc: 'POS, stock management, and e-commerce for clothing and retail stores.' },
  { name: 'Medical Clinics', slug: 'clinics', icon: '🏥', desc: 'Practice management, billing, and appointment booking for clinics.' },
  { name: 'Logistics Companies', slug: 'logistics-companies', icon: '🚛', desc: 'Fleet tracking, invoicing, and operations management for logistics firms.' },
  { name: 'Solar Installers', slug: 'solar-installers', icon: '☀️', desc: 'Quoting, job management and CRM for solar installation businesses.' },
]

export default function IndustriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        {' / '}
        <span className="text-slate-900">Industries</span>
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
        Software by Industry
      </h1>
      <p className="text-lg text-slate-500 mb-10 max-w-2xl">
        Every South African industry has unique software needs. Browse recommended stacks
        built for your type of business.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {industries.map((ind) => (
          <Link
            key={ind.slug}
            href={`/industries/${ind.slug}`}
            className="group bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl">{ind.icon}</span>
              <div>
                <h2 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {ind.name}
                </h2>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{ind.desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
