'use client'

import { useState } from 'react'
import { Wand2, Check } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { mockColumns, mockPreview } from '@/lib/mock'

const STEPS = [
  { key: 'impute', label: 'Impute missing values', detail: 'Fill numeric NaNs with median, categoricals with mode.' },
  { key: 'encode', label: 'One-hot encode categoricals', detail: 'Item_Fat_Content, Item_Type, Outlet_Size → binary columns.' },
  { key: 'scale', label: 'Standardize numeric features', detail: 'Zero-mean / unit-variance scaling.' },
  { key: 'date', label: 'Extract date parts', detail: 'year / month / day / weekday from datetime columns.' },
  { key: 'outlier', label: 'Clip outliers (IQR)', detail: 'Cap values beyond 1.5×IQR.' },
]

export default function FeatureEngineering() {
  const [on, setOn] = useState<Record<string, boolean>>({ impute: true, encode: true, scale: false, date: false, outlier: false })
  const [applied, setApplied] = useState(false)

  const toggle = (k: string) => { setOn((s) => ({ ...s, [k]: !s[k] })); setApplied(false) }
  const derived = ['Item_Fat_Content_LowFat', 'Item_Fat_Content_Regular', 'Item_Type_Dairy', 'Outlet_Size_Medium', 'Item_Weight_scaled']

  return (
    <div>
      <PageHeader title="Feature Engineering" subtitle="Pick transformations and apply them to your dataset. New columns are previewed instantly." />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-3">
          {STEPS.map((s) => (
            <button key={s.key} onClick={() => toggle(s.key)} className={`glass card-hover w-full text-left rounded-xl p-4 flex gap-3 ${on[s.key] ? 'border-[var(--brand)]/50' : ''}`}>
              <span className={`mt-0.5 w-5 h-5 rounded-md grid place-items-center shrink-0 ${on[s.key] ? 'btn-grad' : 'border border-[var(--panel-border)]'}`}>
                {on[s.key] && <Check size={14} />}
              </span>
              <span>
                <span className="font-medium block">{s.label}</span>
                <span className="text-muted text-sm">{s.detail}</span>
              </span>
            </button>
          ))}
          <button onClick={() => setApplied(true)} className="btn-grad w-full rounded-xl py-3 font-semibold flex items-center justify-center gap-2">
            <Wand2 size={18} /> Apply transformations
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-2xl p-5 overflow-auto scroll-thin">
            <h3 className="font-semibold mb-3">Source preview</h3>
            <table className="w-full text-sm">
              <thead><tr className="text-muted text-left">{mockColumns.map((c) => <th key={c} className="px-3 py-2 whitespace-nowrap">{c}</th>)}</tr></thead>
              <tbody>
                {mockPreview.map((row, i) => (
                  <tr key={i} className="border-t border-[var(--panel-border)]">
                    {mockColumns.map((c) => <td key={c} className="px-3 py-2 whitespace-nowrap">{String((row as Record<string, unknown>)[c])}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {applied && (
            <div className="glass rounded-2xl p-5">
              <h3 className="font-semibold mb-3 text-emerald-600">✓ Engineered features</h3>
              <p className="text-muted text-sm mb-3">{Object.values(on).filter(Boolean).length} transformations applied · {derived.length} new columns generated.</p>
              <div className="flex flex-wrap gap-2">
                {derived.map((d) => <span key={d} className="glass rounded-full px-3 py-1 text-sm">{d}</span>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
