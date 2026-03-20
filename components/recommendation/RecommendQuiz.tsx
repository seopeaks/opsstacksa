'use client'
import { useState } from 'react'
import { ArrowRight, ArrowLeft, Loader2, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import type { RecommendedVendor } from '@/lib/recommendation'
import { formatZAR } from '@/lib/utils'
import { trackEvent } from '@/components/layout/Analytics'

const industries = [
  { label: 'Bike Shop', value: 'bike-shops' },
  { label: 'Auto Repair', value: 'auto-repair' },
  { label: 'Electrician', value: 'electricians' },
  { label: 'Plumber', value: 'plumbers' },
  { label: 'Hair Salon', value: 'salons' },
  { label: 'Coffee Shop / Cafe', value: 'coffee-shops' },
  { label: 'Boutique / Retail', value: 'boutiques' },
  { label: 'Medical Clinic', value: 'clinics' },
  { label: 'Logistics', value: 'logistics-companies' },
  { label: 'Solar Installer', value: 'solar-installers' },
  { label: 'Other', value: 'other' },
]

const staffOptions = [
  { label: 'Just me', value: 1 },
  { label: '2–5', value: 3 },
  { label: '6–15', value: 10 },
  { label: '16–50', value: 30 },
  { label: '50+', value: 75 },
]

const budgetOptions = [
  { label: 'Under R500/mo', value: 500 },
  { label: 'R500–R1,500/mo', value: 1000 },
  { label: 'R1,500–R3,000/mo', value: 2250 },
  { label: 'R3,000–R5,000/mo', value: 4000 },
  { label: 'R5,000+/mo', value: 7500 },
]

const setupOptions = [
  { label: 'I\'ll set it up myself', value: true },
  { label: 'I want help with setup', value: false },
]

interface QuizState {
  industry: string
  staffCount: number
  budget: number
  selfSetup: boolean
  city: string
}

export function RecommendQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Partial<QuizState>>({})
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<RecommendedVendor[] | null>(null)

  const steps = [
    {
      question: 'What type of business do you run?',
      field: 'industry' as const,
      options: industries.map((i) => ({ label: i.label, value: i.value })),
    },
    {
      question: 'How many staff do you have?',
      field: 'staffCount' as const,
      options: staffOptions,
    },
    {
      question: 'What\'s your monthly software budget?',
      field: 'budget' as const,
      options: budgetOptions,
    },
    {
      question: 'How do you prefer to get started?',
      field: 'selfSetup' as const,
      options: setupOptions,
    },
  ]

  async function getResults(finalAnswers: Partial<QuizState>) {
    setLoading(true)
    trackEvent('quiz_complete', { industry: finalAnswers.industry ?? 'unknown' })
    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalAnswers),
      })
      const data = await res.json()
      setResults(data.vendors ?? [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  function selectOption(field: keyof QuizState, value: string | number | boolean) {
    if (step === 0) trackEvent('quiz_start')
    const updated = { ...answers, [field]: value }
    setAnswers(updated)
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      setStep(steps.length)
      getResults(updated)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
        <Loader2 size={32} className="animate-spin text-blue-600 mx-auto mb-4" />
        <p className="font-semibold text-slate-900">Analysing your business needs...</p>
        <p className="text-sm text-slate-500 mt-1">Finding the best tools for you</p>
      </div>
    )
  }

  if (results !== null) {
    return (
      <div className="space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-1">Your recommended stack</h2>
          <p className="text-sm text-slate-500">
            Based on your answers, here are the best tools for your business.
          </p>
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <p className="text-slate-500">
              We don't have enough data for a tailored recommendation yet. Browse our{' '}
              <Link href="/categories" className="text-blue-600 hover:underline">categories</Link> instead.
            </p>
          </div>
        ) : (
          results.map((vendor, i) => (
            <div key={vendor.id} className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-slate-900">{vendor.name}</p>
                      <p className="text-xs text-blue-600 font-medium">{vendor.category}</p>
                    </div>
                    {vendor.priceFrom && (
                      <span className="text-sm font-semibold text-slate-700 shrink-0">
                        {formatZAR(vendor.priceFrom)}/mo
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-2">{vendor.whyItFits}</p>
                  <div className="flex gap-3 mt-4">
                    <Link
                      href={`/vendors/${vendor.slug}`}
                      className="text-sm font-medium text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      Read review
                    </Link>
                    {vendor.affiliateUrl && (
                      <a
                        href={vendor.affiliateUrl}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="text-sm font-medium bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1"
                      >
                        Visit <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        <div className="text-center">
          <button
            onClick={() => { setResults(null); setStep(0); setAnswers({}) }}
            className="text-sm text-slate-500 hover:text-slate-700 underline"
          >
            Start over
          </button>
        </div>
      </div>
    )
  }

  const currentStep = steps[step]
  const progress = ((step) / steps.length) * 100

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Progress */}
      <div className="h-1.5 bg-slate-100">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-6 md:p-8">
        <p className="text-xs font-medium text-slate-400 mb-6">
          Question {step + 1} of {steps.length}
        </p>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">
          {currentStep.question}
        </h2>
        <div className="grid gap-2">
          {currentStep.options.map((opt) => (
            <button
              key={String(opt.value)}
              onClick={() => selectOption(currentStep.field, opt.value)}
              className="flex items-center justify-between w-full text-left px-4 py-3 border border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all group"
            >
              <span className="font-medium text-slate-800 group-hover:text-blue-700">
                {opt.label}
              </span>
              <ArrowRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
            </button>
          ))}
        </div>

        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 mt-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back
          </button>
        )}
      </div>
    </div>
  )
}
