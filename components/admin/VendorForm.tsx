'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Trash2 } from 'lucide-react'
import { slugify } from '@/lib/utils'

interface Category { id: string; name: string }
interface Industry { id: string; name: string }

interface VendorFormProps {
  vendor?: {
    id: string
    name: string
    slug: string
    tagline: string | null
    description: string | null
    longDescription: string | null
    websiteUrl: string | null
    affiliateUrl: string | null
    pricingModel: string | null
    priceFrom: number | null
    trialDays: number | null
    rating: number | null
    featured: boolean
    verified: boolean
    published: boolean
    saHosted: boolean
    mobileApp: boolean
    apiAvailable: boolean
    selfSetup: boolean
    metaTitle: string | null
    metaDesc: string | null
    pros?: string
    cons?: string
    categoryIds?: string[]
    industryIds?: string[]
  }
  categories: Category[]
  industries: Industry[]
}

export function VendorForm({ vendor, categories, industries }: VendorFormProps) {
  const router = useRouter()
  const isEdit = !!vendor
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: vendor?.name ?? '',
    slug: vendor?.slug ?? '',
    tagline: vendor?.tagline ?? '',
    description: vendor?.description ?? '',
    longDescription: vendor?.longDescription ?? '',
    websiteUrl: vendor?.websiteUrl ?? '',
    affiliateUrl: vendor?.affiliateUrl ?? '',
    pricingModel: vendor?.pricingModel ?? 'subscription',
    priceFrom: vendor?.priceFrom?.toString() ?? '',
    trialDays: vendor?.trialDays?.toString() ?? '',
    rating: vendor?.rating?.toString() ?? '',
    featured: vendor?.featured ?? false,
    verified: vendor?.verified ?? false,
    published: vendor?.published ?? true,
    saHosted: vendor?.saHosted ?? false,
    mobileApp: vendor?.mobileApp ?? false,
    apiAvailable: vendor?.apiAvailable ?? false,
    selfSetup: vendor?.selfSetup ?? true,
    metaTitle: vendor?.metaTitle ?? '',
    metaDesc: vendor?.metaDesc ?? '',
    pros: vendor?.pros ?? '',
    cons: vendor?.cons ?? '',
    categoryIds: vendor?.categoryIds ?? [],
    industryIds: vendor?.industryIds ?? [],
  })

  function set(field: string, value: string | boolean | string[]) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleNameChange(name: string) {
    setForm((f) => ({ ...f, name, slug: isEdit ? f.slug : slugify(name) }))
  }

  function toggleMulti(field: 'categoryIds' | 'industryIds', id: string) {
    setForm((f) => {
      const arr = f[field]
      return {
        ...f,
        [field]: arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id],
      }
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const body = {
        ...form,
        priceFrom: form.priceFrom ? parseFloat(form.priceFrom) : null,
        trialDays: form.trialDays ? parseInt(form.trialDays) : null,
        rating: form.rating ? parseFloat(form.rating) : null,
      }

      const url = isEdit ? `/api/admin/vendors/${vendor.id}` : '/api/admin/vendors'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(JSON.stringify(data.error))
        return
      }

      router.push('/admin/vendors')
      router.refresh()
    } catch {
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete ${vendor?.name}? This cannot be undone.`)) return
    setDeleting(true)
    try {
      await fetch(`/api/admin/vendors/${vendor!.id}`, { method: 'DELETE' })
      router.push('/admin/vendors')
      router.refresh()
    } finally {
      setDeleting(false)
    }
  }

  const inputClass = 'w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
  const labelClass = 'block text-sm font-medium text-slate-700 mb-1'
  const checkboxLabel = 'flex items-center gap-2 text-sm text-slate-700 cursor-pointer'

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      {/* Core */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-bold text-slate-900">Basic info</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Name *</label>
            <input className={inputClass} value={form.name} onChange={(e) => handleNameChange(e.target.value)} required />
          </div>
          <div>
            <label className={labelClass}>Slug *</label>
            <input className={inputClass} value={form.slug} onChange={(e) => set('slug', e.target.value)} required />
          </div>
        </div>
        <div>
          <label className={labelClass}>Tagline</label>
          <input className={inputClass} value={form.tagline} onChange={(e) => set('tagline', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Short description</label>
          <textarea className={inputClass} rows={2} value={form.description} onChange={(e) => set('description', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Long description (HTML allowed)</label>
          <textarea className={inputClass} rows={5} value={form.longDescription} onChange={(e) => set('longDescription', e.target.value)} />
        </div>
      </section>

      {/* URLs */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-bold text-slate-900">URLs</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Website URL</label>
            <input className={inputClass} type="url" value={form.websiteUrl} onChange={(e) => set('websiteUrl', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Affiliate URL</label>
            <input className={inputClass} type="url" value={form.affiliateUrl} onChange={(e) => set('affiliateUrl', e.target.value)} />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-bold text-slate-900">Pricing</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Model</label>
            <select className={inputClass} value={form.pricingModel} onChange={(e) => set('pricingModel', e.target.value)}>
              {['subscription', 'usage', 'freemium', 'once-off'].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Price from (ZAR/mo)</label>
            <input className={inputClass} type="number" value={form.priceFrom} onChange={(e) => set('priceFrom', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Trial days</label>
            <input className={inputClass} type="number" value={form.trialDays} onChange={(e) => set('trialDays', e.target.value)} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Rating (0–5)</label>
          <input className="w-32 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" type="number" step="0.1" min="0" max="5" value={form.rating} onChange={(e) => set('rating', e.target.value)} />
        </div>
      </section>

      {/* Flags */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="font-bold text-slate-900 mb-4">Flags</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {([
            ['published', 'Published'],
            ['featured', 'Featured'],
            ['verified', 'Verified'],
            ['saHosted', 'SA Hosted'],
            ['mobileApp', 'Mobile App'],
            ['apiAvailable', 'API Available'],
            ['selfSetup', 'Self Setup'],
          ] as [keyof typeof form, string][]).map(([key, label]) => (
            <label key={key} className={checkboxLabel}>
              <input
                type="checkbox"
                checked={form[key] as boolean}
                onChange={(e) => set(key, e.target.checked)}
                className="rounded border-slate-300 text-blue-600"
              />
              {label}
            </label>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="font-bold text-slate-900 mb-4">Categories (first = primary)</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {categories.map((cat) => (
            <label key={cat.id} className={checkboxLabel}>
              <input
                type="checkbox"
                checked={form.categoryIds.includes(cat.id)}
                onChange={() => toggleMulti('categoryIds', cat.id)}
                className="rounded border-slate-300 text-blue-600"
              />
              {cat.name}
            </label>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="font-bold text-slate-900 mb-4">Industries</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {industries.map((ind) => (
            <label key={ind.id} className={checkboxLabel}>
              <input
                type="checkbox"
                checked={form.industryIds.includes(ind.id)}
                onChange={() => toggleMulti('industryIds', ind.id)}
                className="rounded border-slate-300 text-blue-600"
              />
              {ind.name}
            </label>
          ))}
        </div>
      </section>

      {/* Pros / Cons */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-bold text-slate-900">Pros & Cons (one per line)</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Pros</label>
            <textarea className={inputClass} rows={4} value={form.pros} onChange={(e) => set('pros', e.target.value)} placeholder="Easy to use&#10;SA bank integration&#10;Mobile app" />
          </div>
          <div>
            <label className={labelClass}>Cons</label>
            <textarea className={inputClass} rows={4} value={form.cons} onChange={(e) => set('cons', e.target.value)} placeholder="No offline mode&#10;Pricey for small teams" />
          </div>
        </div>
      </section>

      {/* SEO */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-bold text-slate-900">SEO</h2>
        <div>
          <label className={labelClass}>Meta title</label>
          <input className={inputClass} value={form.metaTitle} onChange={(e) => set('metaTitle', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Meta description</label>
          <textarea className={inputClass} rows={2} value={form.metaDesc} onChange={(e) => set('metaDesc', e.target.value)} />
        </div>
      </section>

      <div className="flex items-center justify-between">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          {loading && <Loader2 size={15} className="animate-spin" />}
          {isEdit ? 'Save changes' : 'Create vendor'}
        </button>

        {isEdit && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium"
          >
            {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
            Delete vendor
          </button>
        )}
      </div>
    </form>
  )
}
