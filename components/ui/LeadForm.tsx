'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle } from 'lucide-react'
import { trackEvent } from '@/components/layout/Analytics'

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, 'You must consent to continue'),
})

type FormData = z.infer<typeof schema>

interface LeadFormProps {
  type: 'demo' | 'setup-help' | 'quote' | 'general'
  source?: string
  vendorId?: string
  title?: string
  description?: string
}

export function LeadForm({ type, source, vendorId, title, description }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  async function onSubmit(data: FormData) {
    setLoading(true)
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, type, source, vendorId }),
      })
      trackEvent('lead_submit', { type, source: source ?? 'unknown' })
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
        <CheckCircle size={32} className="text-green-600 mx-auto mb-3" />
        <h3 className="font-bold text-green-900 mb-1">Got it!</h3>
        <p className="text-sm text-green-700">
          We'll be in touch within one business day.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      {title && <h3 className="font-bold text-slate-900 mb-1">{title}</h3>}
      {description && <p className="text-sm text-slate-500 mb-4">{description}</p>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <input
            {...register('name')}
            placeholder="Your name"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <input
            {...register('email')}
            type="email"
            placeholder="Email address"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <input
            {...register('phone')}
            type="tel"
            placeholder="Phone (optional)"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <textarea
            {...register('message')}
            placeholder="Tell us about your business..."
            rows={3}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>
        <div className="flex items-start gap-2">
          <input
            {...register('consent')}
            type="checkbox"
            id={`consent-${type}`}
            className="mt-0.5 rounded border-slate-300 text-blue-600"
          />
          <label htmlFor={`consent-${type}`} className="text-xs text-slate-500 leading-relaxed">
            I consent to being contacted in accordance with{' '}
            <a href="/privacy-policy" className="underline" target="_blank">POPIA</a>{' '}
            and OpsStack SA's privacy policy.
          </label>
        </div>
        {errors.consent && <p className="text-red-500 text-xs">{errors.consent.message}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
        >
          {loading ? 'Sending...' : 'Get in touch'}
        </button>
      </form>
    </div>
  )
}
