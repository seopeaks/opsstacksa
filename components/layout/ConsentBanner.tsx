'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export function ConsentBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('oss_consent')
    if (!consent) setShow(true)
  }, [])

  function accept() {
    localStorage.setItem('oss_consent', 'accepted')
    setShow(false)
  }

  function decline() {
    localStorage.setItem('oss_consent', 'declined')
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 text-white px-4 py-4 md:py-3">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <p className="text-sm text-slate-200 flex-1">
          We use cookies to improve your experience and track performance. See our{' '}
          <Link href="/privacy-policy" className="underline hover:text-white">
            Privacy Policy
          </Link>
          . In accordance with POPIA, you may opt out at any time.
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={accept}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Accept
          </button>
          <button
            onClick={decline}
            className="bg-slate-700 hover:bg-slate-600 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  )
}
