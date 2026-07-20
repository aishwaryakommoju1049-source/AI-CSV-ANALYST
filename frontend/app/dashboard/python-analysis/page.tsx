'use client'

import { useState } from 'react'
import { Code2, Play, Table2, Sigma, LineChart as LineIcon, Layers } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import PageHeader from '@/components/PageHeader'
import KPICard from '@/components/KPICARD'

const LIBS = [
  { name: 'pandas', icon: Table2, desc: 'DataFrames — load, clean, group & aggregate tabular data.' },
  { name: 'NumPy', icon: Sigma, desc: 'Fast n-dimensional arrays & vectorized math.' },
  { name: 'Matplotlib', icon: LineIcon, desc: 'Foundational 2D plotting for any chart.' },
  { name: 'Seaborn', icon: Layers, desc: 'Statistical visualizations on top of Matplotlib.' },
]

const SNIPPET = `import pandas as pd

df = pd.read_csv("data.csv")
print(df.describe())

# top categories by mean sales
df.groupby("Item_Type")["Item_Sales"].mean().sort_values(ascending=False)`

const SUMMARY = [
  { name: 'Item_Sales', value: 2181 },
  { name: 'Item_Weight', value: 12 },
  { name: 'Item_MRP', value: 140 },
  { name: 'Outlet_Age', value: 18 },
]

export default function PythonAnalysisPage() {
  const [ran, setRan] = useState(false)
  const [busy, setBusy] = useState(false)

  const run = () => { setBusy(true); setRan(false); setTimeout(() => { setBusy(false); setRan(true) }, 1100) }

  return (
    <div>
      <PageHeader title="Analysing Data using Python" subtitle="Explore your dataset with pandas, NumPy and visualize with Matplotlib & Seaborn." />

      <div className="flex flex-wrap gap-4 mb-6">
        <KPICard title="Rows" value="8,523" icon={Table2} />
        <KPICard title="Columns" value="12" icon={Layers} />
        <KPICard title="Numeric" value="6" icon={Sigma} />
        <KPICard title="Missing %" value="2.4%" icon={LineIcon} hint="before cleaning" />
      </div>

      {/* Library cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {LIBS.map((l) => (
          <div key={l.name} className="glass card-hover rounded-2xl p-5 flex flex-col h-full">
            <div className="w-11 h-11 rounded-xl btn-grad grid place-items-center mb-3"><l.icon size={20} /></div>
            <p className="font-semibold">{l.name}</p>
            <p className="text-muted text-sm mt-1 flex-1">{l.desc}</p>
          </div>
        ))}
      </div>

      {/* Code + run */}
      <div className="glass rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2"><Code2 size={18} /> Analysis script</h3>
          <button onClick={run} disabled={busy} className="btn-grad rounded-xl px-4 py-2 text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
            <Play size={16} /> {busy ? 'Running…' : 'Run'}
          </button>
        </div>
        <pre className="rounded-xl bg-[#1e1f2b] text-[#d6dbf5] text-sm p-4 overflow-x-auto scroll-thin"><code>{SNIPPET}</code></pre>
      </div>

      {busy && <div className="glass rounded-2xl p-6 text-muted flex items-center gap-2"><Code2 size={18} className="animate-pulse" /> Executing in Python kernel…</div>}

      {ran && (
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">df.describe() — column means</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={SUMMARY} layout="vertical" margin={{ left: 24 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" stroke="#93a0b5" fontSize={12} width={90} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid rgba(38,40,70,0.12)', borderRadius: 12, color: '#2c2f3a' }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {SUMMARY.map((_, i) => <Cell key={i} fill={['#9d8cff', '#8a9bf0', '#7cc0d4', '#8fe3c8'][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
