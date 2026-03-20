'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const nav = [
  { label: 'Categories', href: '/categories' },
  { label: 'Industries', href: '/industries' },
  { label: 'Compare', href: '/compare' },
  { label: 'Alternatives', href: '/alternatives' },
  { label: 'Guides', href: '/guides' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <span className="text-blue-600">Ops</span>Stack SA
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/recommend"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Get Recommendation
            </Link>
          </div>
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/recommend"
            onClick={() => setOpen(false)}
            className="block mt-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg text-center"
          >
            Get Recommendation
          </Link>
        </div>
      )}
    </header>
  )
}
