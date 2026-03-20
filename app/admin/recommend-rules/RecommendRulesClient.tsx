'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Rule {
  id: string
  industryId: string | null
  minBudget: number | null
  maxBudget: number | null
  minStaff: number | null
  maxStaff: number | null
  vendorIds: unknown
  weight: number
  active: boolean
}
interface Opt { id: string; name: string }

const EMPTY = {
  industryId: '',
  minBudget: '',
  maxBudget: '',
  minStaff: '',
  maxStaff: '',
  weight: '1',
  active: true,
}

export function RecommendRulesClient({ rules, categories, industries }: {
  rules: Rule[]; categories: Opt[]; industries: Opt[]
}) {
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  // categories unused but accepted to keep server component simple
  void categories

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const res = await fetch('/api/admin/recommend-rules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        industryId: form.industryId || null,
        minBudget: form.minBudget ? Number(form.minBudget) : null,
        maxBudget: form.maxBudget ? Number(form.maxBudget) : null,
        minStaff: form.minStaff ? Number(form.minStaff) : null,
        maxStaff: form.maxStaff ? Number(form.maxStaff) : null,
        vendorIds: [],
        weight: Number(form.weight),
        active: form.active,
      }),
    })
    if (res.ok) {
      setShowForm(false)
      setForm(EMPTY)
      router.refresh()
    }
    setSaving(false)
  }

  async function toggleActive(rule: Rule) {
    await fetch(`/api/admin/recommend-rules/${rule.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !rule.active }),
    })
    router.refresh()
  }

  async function deleteRule(id: string) {
    if (!confirm('Delete this rule?')) return
    await fetch(`/api/admin/recommend-rules/${id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Recommendation Rules</h1>
          <p className="text-sm text-slate-500 mt-1">Rules that adjust vendor weights in recommendation results based on industry, budget, or staff size.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700">
          {showForm ? 'Cancel' : '+ Add Rule'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white border border-blue-200 rounded-xl p-5 mb-6 space-y-4">
          <h2 className="font-semibold text-slate-900">New Rule</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Industry</label>
              <select value={form.industryId} onChange={(e) => setForm({ ...form, industryId: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm">
                <option value="">Any industry</option>
                {industries.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Weight (boost multiplier)</label>
              <input type="number" min="1" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Budget Range (ZAR/mo)</label>
              <div className="flex gap-2">
                <input type="number" placeholder="Min" value={form.minBudget} onChange={(e) => setForm({ ...form, minBudget: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                <input type="number" placeholder="Max" value={form.maxBudget} onChange={(e) => setForm({ ...form, maxBudget: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Staff Range</label>
              <div className="flex gap-2">
                <input type="number" placeholder="Min" value={form.minStaff} onChange={(e) => setForm({ ...form, minStaff: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                <input type="number" placeholder="Max" value={form.maxStaff} onChange={(e) => setForm({ ...form, maxStaff: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="ruleActive" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="rounded" />
            <label htmlFor="ruleActive" className="text-sm text-slate-700">Active</label>
          </div>
          <button type="submit" disabled={saving} className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
            {saving ? 'Saving…' : 'Create Rule'}
          </button>
        </form>
      )}

      {rules.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-slate-500">No recommendation rules yet. Rules let you weight vendors more heavily for certain industries, budgets, or staff sizes.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Conditions</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Weight</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-700">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rules.map((rule) => (
                <tr key={rule.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-600 text-xs">
                    {[
                      rule.industryId && 'Industry filter',
                      (rule.minBudget || rule.maxBudget) && `Budget R${rule.minBudget ?? '0'}–R${rule.maxBudget ?? '∞'}`,
                      (rule.minStaff || rule.maxStaff) && `Staff ${rule.minStaff ?? '1'}–${rule.maxStaff ?? '∞'}`,
                    ].filter(Boolean).join(' · ') || 'No conditions (global)'}
                  </td>
                  <td className="px-4 py-3 text-slate-900 font-medium">×{rule.weight}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleActive(rule)} className={`px-2 py-0.5 rounded-full text-xs font-medium cursor-pointer ${rule.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                      {rule.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => deleteRule(rule.id)} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
