'use client'

import { useState } from 'react'
import { Rocket, GitBranch, Activity, RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import PageHeader from '@/components/PageHeader'
import KPICard from '@/components/KPICARD'

const MODELS = [
  { name: 'churn-rf', version: 'v3', stage: 'Production', acc: '0.91', drift: 'low' },
  { name: 'sales-xgb', version: 'v2', stage: 'Staging', acc: '0.88', drift: 'low' },
  { name: 'segment-kmeans', version: 'v1', stage: 'Production', acc: '—', drift: 'high' },
]

const DRIFT = [
  { day: 'Mon', psi: 0.04 },
  { day: 'Tue', psi: 0.05 },
  { day: 'Wed', psi: 0.07 },
  { day: 'Thu', psi: 0.11 },
  { day: 'Fri', psi: 0.18 },
  { day: 'Sat', psi: 0.15 },
  { day: 'Sun', psi: 0.21 },
]

export default function MLOpsPage() {
  const [deploying, setDeploying] = useState('')

  const deploy = (name: string) => {
    setDeploying(name)
    setTimeout(() => setDeploying(''), 1300)
  }

  return (
    <div>
      <PageHeader title="MLOps" subtitle="Deploy, version and monitor your models in production — track accuracy and data drift over time." />

      <div className="flex flex-wrap gap-4 mb-6">
        <KPICard title="Models Deployed" value="3" icon={Rocket} hint="2 in production" />
        <KPICard title="Avg Accuracy" value="0.90" icon={CheckCircle2} />
        <KPICard title="Pipelines" value="5" icon={GitBranch} hint="CI/CD active" />
        <KPICard title="Drift Alerts" value="1" icon={AlertTriangle} hint="this week" />
      </div>

      {/* Model registry */}
      <div className="glass rounded-2xl p-6 mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><GitBranch size={18} /> Model Registry</h3>
        <div className="space-y-2">
          {MODELS.map((m) => (
            <div key={m.name} className="glass rounded-xl p-4 flex flex-wrap items-center gap-3 justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl btn-grad grid place-items-center"><Rocket size={18} /></div>
                <div>
                  <p className="font-medium">{m.name} <span className="text-muted text-xs">{m.version}</span></p>
                  <p className="text-muted text-xs">Accuracy {m.acc} · drift {m.drift}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full ${m.stage === 'Production' ? 'bg-[var(--accent)]/15 text-[var(--accent)]' : 'bg-[var(--brand)]/15 text-[var(--brand)]'}`}>{m.stage}</span>
                <button onClick={() => deploy(m.name)} disabled={deploying === m.name} className="btn-grad rounded-lg px-3 py-2 text-sm font-medium flex items-center gap-2 disabled:opacity-60">
                  {deploying === m.name ? <><RefreshCw size={15} className="animate-spin" /> Deploying…</> : <><Rocket size={15} /> Deploy</>}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drift monitor */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><Activity size={18} /> Data Drift (PSI) — last 7 days</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={DRIFT} margin={{ left: 8, right: 8 }}>
            <XAxis dataKey="day" stroke="#93a0b5" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#93a0b5" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid rgba(38,40,70,0.12)', borderRadius: 12, color: '#2c2f3a' }} />
            <Line type="monotone" dataKey="psi" stroke="#7c6cf0" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-muted text-xs mt-3 flex items-center gap-2"><AlertTriangle size={14} className="text-amber-500" /> PSI crossed 0.2 on Sunday — consider retraining the production model.</p>
      </div>
    </div>
  )
}
