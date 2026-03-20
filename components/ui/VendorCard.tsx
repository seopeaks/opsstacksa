'use client'
import Link from 'next/link'
import { ExternalLink, Star, Check } from 'lucide-react'
import { formatZAR } from '@/lib/utils'
import { trackEvent } from '@/components/layout/Analytics'

interface VendorCardProps {
  vendor: {
    id: string
    name: string
    slug: string
    tagline: string | null
    logoUrl: string | null
    priceFrom: number | null
    pricingModel: string | null
    rating: number | null
    reviewCount: number
    affiliateUrl: string | null
    saHosted: boolean
    mobileApp: boolean
    trialDays: number | null
    featured?: boolean
    affiliateLinkId?: string | null
  }
  highlights?: string[]
  rank?: number
  source?: string
}

export function VendorCard({ vendor, highlights, rank, source }: VendorCardProps) {
  function handleAffiliateClick() {
    trackEvent('vendor_click', {
      vendor_name: vendor.name,
      vendor_slug: vendor.slug,
      source: source ?? 'unknown',
    })
    if (vendor.affiliateLinkId) {
      fetch('/api/affiliate-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ linkId: vendor.affiliateLinkId }),
      }).catch(() => {})
    }
  }

  return (
    <div className={`bg-white border rounded-xl overflow-hidden transition-shadow hover:shadow-md ${vendor.featured ? 'border-blue-300 shadow-sm' : 'border-slate-200'}`}>
      {vendor.featured && (
        <div className="bg-blue-600 text-white text-xs font-semibold px-4 py-1.5 text-center">
          ★ Featured
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start gap-4">
          {rank && (
            <span className="flex-shrink-0 w-7 h-7 bg-slate-100 text-slate-700 rounded-full text-sm font-bold flex items-center justify-center">
              {rank}
            </span>
          )}
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
            {vendor.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={vendor.logoUrl} alt={vendor.name} className="w-10 h-10 object-contain rounded" />
            ) : (
              vendor.name.charAt(0)
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-slate-900">{vendor.name}</h3>
              {vendor.saHosted && (
                <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">
                  SA Hosted
                </span>
              )}
              {vendor.mobileApp && (
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                  Mobile App
                </span>
              )}
            </div>
            {vendor.tagline && (
              <p className="text-sm text-slate-500 mt-0.5">{vendor.tagline}</p>
            )}
            {vendor.rating && (
              <div className="flex items-center gap-1 mt-1">
                <Star size={13} className="text-amber-400 fill-amber-400" />
                <span className="text-sm font-medium text-slate-700">{vendor.rating.toFixed(1)}</span>
                <span className="text-xs text-slate-400">({vendor.reviewCount})</span>
              </div>
            )}
          </div>
        </div>

        {highlights && highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-slate-600">
                <Check size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
          <div>
            {vendor.priceFrom ? (
              <div>
                <span className="text-lg font-bold text-slate-900">
                  {formatZAR(vendor.priceFrom)}
                </span>
                <span className="text-xs text-slate-400">/mo</span>
              </div>
            ) : (
              <span className="text-sm text-slate-500">Price on request</span>
            )}
            {vendor.trialDays && (
              <p className="text-xs text-green-600 font-medium mt-0.5">
                {vendor.trialDays}-day free trial
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Link
              href={`/vendors/${vendor.slug}`}
              onClick={() => trackEvent('vendor_review_click', { vendor_slug: vendor.slug, source: source ?? 'unknown' })}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Review
            </Link>
            {vendor.affiliateUrl && (
              <a
                href={vendor.affiliateUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                onClick={handleAffiliateClick}
                className="text-sm font-medium bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1"
              >
                Visit <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
