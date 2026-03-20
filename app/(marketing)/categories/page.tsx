import Link from 'next/link'
import type { Metadata } from 'next'
import { buildMeta } from '@/lib/seo'

export const metadata: Metadata = buildMeta({
  title: 'Business Software Categories for South African SMEs',
  description: 'Compare accounting, payroll, POS, CRM and more — organised by category with SA pricing and expert reviews.',
  path: '/categories',
})

const categories = [
  { name: 'Accounting Software', slug: 'accounting', icon: '📊', desc: 'Manage invoices, expenses and tax. SARS-compliant options for SA businesses.', count: 12 },
  { name: 'Payroll Software', slug: 'payroll', icon: '💰', desc: 'Automate salaries, PAYE, UIF and SDL compliance for South African staff.', count: 8 },
  { name: 'POS Systems', slug: 'pos', icon: '🏪', desc: 'Point-of-sale for retail, restaurants, and service businesses.', count: 14 },
  { name: 'Booking Software', slug: 'booking-software', icon: '📅', desc: 'Online appointment and booking management for service businesses.', count: 9 },
  { name: 'CRM Software', slug: 'crm', icon: '👥', desc: 'Manage leads, customers and sales pipelines to grow your business.', count: 10 },
  { name: 'Job Card / Field Service', slug: 'job-card-software', icon: '🔧', desc: 'Track jobs, technicians, and field service operations.', count: 6 },
  { name: 'Website Hosting', slug: 'website-hosting', icon: '🌐', desc: 'SA-based and international hosting for business websites.', count: 11 },
  { name: 'Payment Gateways', slug: 'payment-gateways', icon: '💳', desc: 'Accept online and in-store payments in South Africa.', count: 7 },
  { name: 'Business Fibre', slug: 'business-fibre', icon: '📡', desc: 'Fast, reliable fibre internet for South African offices and shops.', count: 8 },
  { name: 'CCTV / Security Systems', slug: 'cctv-security', icon: '🔒', desc: 'Camera and security solutions for business premises.', count: 6 },
]

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        {' / '}
        <span className="text-slate-900">Categories</span>
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
        Business Software Categories
      </h1>
      <p className="text-lg text-slate-500 mb-10 max-w-2xl">
        Browse all software categories. Each category includes in-depth reviews, ZAR pricing,
        and expert recommendations for South African businesses.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/categories/${cat.slug}`}
            className="group bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl">{cat.icon}</span>
              <div>
                <h2 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {cat.name}
                </h2>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{cat.desc}</p>
                <p className="text-xs text-slate-400 mt-3">{cat.count} tools reviewed</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
