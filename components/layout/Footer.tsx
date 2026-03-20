import Link from 'next/link'

const links = {
  'Software Categories': [
    { label: 'Accounting Software', href: '/categories/accounting' },
    { label: 'Payroll Software', href: '/categories/payroll' },
    { label: 'POS Systems', href: '/categories/pos' },
    { label: 'CRM Software', href: '/categories/crm' },
    { label: 'Booking Software', href: '/categories/booking-software' },
    { label: 'Job Card Software', href: '/categories/job-card-software' },
  ],
  Industries: [
    { label: 'Bike Shops', href: '/industries/bike-shops' },
    { label: 'Auto Repair', href: '/industries/auto-repair' },
    { label: 'Salons', href: '/industries/salons' },
    { label: 'Coffee Shops', href: '/industries/coffee-shops' },
    { label: 'Clinics', href: '/industries/clinics' },
    { label: 'Electricians', href: '/industries/electricians' },
  ],
  Tools: [
    { label: 'Recommendation Engine', href: '/recommend' },
    { label: 'Compare Software', href: '/compare' },
    { label: 'Guides', href: '/guides' },
    { label: 'Alternatives', href: '/alternatives' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
    { label: 'Review Methodology', href: '/review-methodology' },
    { label: 'Editorial Policy', href: '/editorial-policy' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h3 className="text-white font-semibold text-sm mb-3">{section}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg mb-1">
              <span className="text-blue-400">Ops</span>Stack SA
            </p>
            <p className="text-xs text-slate-500">
              Helping South African businesses find the right software stack since 2024.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} OpsStack SA. Some links on this site are affiliate links.{' '}
            <Link href="/affiliate-disclosure" className="underline hover:text-slate-300">
              Learn more
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
