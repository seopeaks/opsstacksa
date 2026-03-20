import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Analytics } from '@/components/layout/Analytics'
import { ConsentBanner } from '@/components/layout/ConsentBanner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    template: '%s | OpsStack SA',
    default: 'OpsStack SA — Compare Business Software for South African SMEs',
  },
  description:
    'Find and compare the best accounting, payroll, POS, CRM and operational software for your South African business. Free recommendations, expert reviews.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://opsstacksa.co.za'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <ConsentBanner />
        <Analytics />
      </body>
    </html>
  )
}
