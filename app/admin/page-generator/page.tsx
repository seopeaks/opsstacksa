'use client'
import { useState } from 'react'
import { Wand2, Loader2, CheckCircle } from 'lucide-react'

type PageType = 'city-category' | 'comparison' | 'alternative' | 'best-for'

const pageTypes: { value: PageType; label: string; description: string }[] = [
  { value: 'city-category', label: 'City × Category Pages', description: 'E.g. "Best Accounting Software in Cape Town"' },
  { value: 'comparison', label: 'Comparison Pages', description: 'E.g. "Xero vs Sage — Which is Better?"' },
  { value: 'alternative', label: 'Alternative Pages', description: 'E.g. "Best Alternatives to QuickBooks in SA"' },
  { value: 'best-for', label: 'Best-For Pages', description: 'E.g. "Best POS for Small Coffee Shops"' },
]

export default function PageGeneratorPage() {
  const [type, setType] = useState<PageType>('city-category')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ created: number; skipped: number } | null>(null)

  async function generate() {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/generate-pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type }),
      })
      const data = await res.json()
      setResult(data)
    } catch {
      setResult({ created: 0, skipped: 0 })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Page Generator</h1>
      <p className="text-slate-500 mb-8">
        Generate programmatic SEO pages from your taxonomy data. Pages are only created for
        combinations where sufficient vendor data exists.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {pageTypes.map((pt) => (
          <button
            key={pt.value}
            onClick={() => setType(pt.value)}
            className={`text-left p-4 rounded-xl border-2 transition-all ${type === pt.value ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}
          >
            <p className="font-semibold text-slate-900">{pt.label}</p>
            <p className="text-sm text-slate-500 mt-0.5">{pt.description}</p>
          </button>
        ))}
      </div>

      <button
        onClick={generate}
        disabled={loading}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
        Generate {pageTypes.find((p) => p.value === type)?.label}
      </button>

      {result && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-5 flex items-start gap-3">
          <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-900">Generation complete</p>
            <p className="text-sm text-green-700 mt-1">
              {result.created} pages created · {result.skipped} already existed or skipped
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
