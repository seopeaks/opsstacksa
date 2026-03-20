'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'

interface Option { id: string; name: string }
interface Sponsor {
  id: string; vendorId: string | null; categoryId: string | null
  slot: string; label: string | null; url: string | null
  startDate: string | null; endDate: string | null; active: boolean
}

export default function EditSponsorPage() {
  const router = useRouter()
  const { id } = useParams<{ id: string }>()
  const [vendors, setVendors] = useState<Option[]>([])
  const [categories, setCategories] = useState<Option[]>([])
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<{
    vendorId: string; categoryId: string; slot: string; label: string; url: string
    startDate: string; endDate: string; active: boolean
  } | null>(null)

  useEffect(() => {
    fetch('/api/admin/categories').then((r) => r.json()).then(setCategories).catch(() => {})
    fetch('/api/admin/vendors').then((r) => r.json()).then((data: Option[]) => setVendors(data)).catch(() => {})
    fetch('/api/admin/sponsors').then((r) => r.json()).then((sponsors: Sponsor[]) => {
      const s = sponsors.find((x) => x.id === id)
      if (s) setForm({
        vendorId: s.vendorId ?? '', categoryId: s.categoryId ?? '',
        slot: s.slot, label: s.label ?? '', url: s.url ?? '',
        startDate: s.startDate ? s.startDate.split('T')[0] : '',
        endDate: s.endDate ? s.endDate.split('T')[0] : '',
        active: s.active,
      })
    }).catch(() => {})
  }, [id])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form) return
    setSaving(true)
    const res = await fetch(`/api/admin/sponsors/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        vendorId: form.vendorId || null,
        categoryId: form.categoryId || null,
        startDate: form.startDate || null,
        endDate: form.endDate || null,
      }),
    })
    if (res.ok) {
      router.push('/admin/sponsors')
    } else {
      const data = await res.json()
      alert(JSON.stringify(data.error))
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Delete this sponsor?')) return
    await fetch(`/api/admin/sponsors/${id}`, { method: 'DELETE' })
    router.push('/admin/sponsors')
  }

  if (!form) return <p className="text-slate-500">Loading…</p>

  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-bold text-slate-900 mb-6">Edit Sponsor</h1>
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Vendor</label>
          <select value={form.vendorId} onChange={(e) => setForm({ ...form, vendorId: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm">
            <option value="">— Select vendor —</option>
            {vendors.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Slot</label>
          <select value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm">
            <option value="sidebar">Sidebar</option>
            <option value="top-banner">Top Banner</option>
            <option value="category-top">Category Top</option>
            <option value="inline">Inline</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Label</label>
          <input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">URL</label>
          <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
          <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm">
            <option value="">All categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
            <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
            <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="active" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="rounded" />
          <label htmlFor="active" className="text-sm text-slate-700">Active</label>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
          <button type="button" onClick={() => router.back()} className="text-sm text-slate-600 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
            Cancel
          </button>
          <button type="button" onClick={handleDelete} className="ml-auto text-sm text-red-600 hover:text-red-700">
            Delete
          </button>
        </div>
      </form>
    </div>
  )
}
