'use client'

import { useState } from 'react'
import { Brain, Play } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import PageHeader from '@/components/PageHeader'
import KPICard from '@/components/KPICARD'
import { mockColumns } from '@/lib/mock'

const MODELS = ['Random Forest', 'Gradient Boosting', 'Logistic Regression', 'XGBoost']
const IMPORTANCE = [
  { name: 'Outlet_Size', value: 0.31 },
  { name: 'Item_Type', value: 0.24 },
  { name: 'Item_Weight', value: 0.18 },
  { name: 'Fat_Content', value: 0.15 },
  { name: 'Outlet_Age', value: 0.12 },
]

export default function MLPage() {
  const [target, setTarget] = useState('Outlet_Sales')
  const [model, setModel] = useState(MODELS[0])
  const [trained, setTrained] = useState(false)
  const [busy, setBusy] = useState(false)

  const train = () => { setBusy(true); setTrained(false); setTimeout(() => { setBusy(false); setTrained(true) }, 1300) }

  return (
    <div>
      <PageHeader title="ML Prediction" subtitle="Train a model to predict customer behaviour or business outcomes — no code required." />

      <div className="glass rounded-2xl p-6 mb-6 grid md:grid-cols-3 gap-4 items-end">
        <label className="block">
          <span className="text-muted text-sm">Target column</span>
          <select value={target} onChange={(e) => setTarget(e.target.value)} className="w-full mt-1 bg-white border border-[var(--panel-border)] rounded-lg px-3 py-2 outline-none focus:border-[var(--brand)]">
            {mockColumns.map((c) => <option key={c} className="bg-white">{c}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-muted text-sm">Algorithm</span>
          <select value={model} onChange={(e) => setModel(e.target.value)} className="w-full mt-1 bg-white border border-[var(--panel-border)] rounded-lg px-3 py-2 outline-none focus:border-[var(--brand)]">
            {MODELS.map((m) => <option key={m} className="bg-white">{m}</option>)}
          </select>
        </label>
        <button onClick={train} disabled={busy} className="btn-grad rounded-xl py-2.5 font-semibold flex items-center justify-center gap-2 disabled:opacity-60">
          <Play size={18} /> {busy ? 'Training…' : 'Train model'}
        </button>
      </div>

      {busy && <div className="glass rounded-2xl p-6 text-muted flex items-center gap-2"><Brain size={18} className="animate-pulse" /> Fitting {model} on {target}…</div>}

      {trained && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-4">
            <KPICard title="Accuracy / R²" value="0.91" hint="holdout set" />
            <KPICard title="Precision" value="0.88" />
            <KPICard title="Recall" value="0.85" />
            <KPICard title="Rows trained" value="6,818" />
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Feature importance</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={IMPORTANCE} layout="vertical" margin={{ left: 24 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" stroke="#93a0b5" fontSize={12} width={90} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid rgba(38,40,70,0.12)', borderRadius: 12, color: '#2c2f3a' }} />
                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                  {IMPORTANCE.map((_, i) => <Cell key={i} fill={['#9d8cff', '#8a9bf0', '#7cc0d4', '#6fb6c9', '#8fe3c8'][i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
