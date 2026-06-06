'use client'

import { ExternalLink, BarChart3, RefreshCw, Maximize2 } from 'lucide-react'
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, Tooltip } from 'recharts'
import PageHeader from '@/components/PageHeader'
import { mockChart } from '@/lib/mock'

// Where "Open in Power BI" points — your published report / Power BI service.
const POWERBI_URL = 'https://app.powerbi.com/'

const PIE = [
  { name: 'Dairy', value: 32 },
  { name: 'Snacks', value: 24 },
  { name: 'Drinks', value: 20 },
  { name: 'Household', value: 14 },
  { name: 'Other', value: 10 },
]
const COLORS = ['#9d8cff', '#8a9bf0', '#6fb6c9', '#8fe3c8', '#c9a8e0']

export default function Dashboards() {
  return (
    <div>
      <PageHeader
        title="Power BI Dashboards"
        subtitle="Interactive BI views of your data. Open in Power BI to slice by date, region and more, or edit the report."
        right={
          <a href={POWERBI_URL} target="_blank" rel="noreferrer" className="btn-grad rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center gap-2">
            <ExternalLink size={16} /> Open in Power BI
          </a>
        }
      />

      <div className="glass rounded-2xl p-4 mb-6 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 text-sm text-muted">
          <BarChart3 size={18} className="text-[var(--accent)]" /> Report: <span className="text-[var(--text)] font-medium">Sales Overview — FY26</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="glass rounded-lg px-3 py-2 text-sm flex items-center gap-1.5 hover:bg-black/5"><RefreshCw size={15} /> Refresh</button>
          <a href={POWERBI_URL} target="_blank" rel="noreferrer" className="glass rounded-lg px-3 py-2 text-sm flex items-center gap-1.5 hover:bg-black/5"><Maximize2 size={15} /> Full screen</a>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Sales by month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockChart}>
              <XAxis dataKey="name" stroke="#93a0b5" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid rgba(38,40,70,0.12)', borderRadius: 12, color: '#2c2f3a' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#9d8cff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Category mix</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={PIE} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {PIE.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#ffffff', border: '1px solid rgba(38,40,70,0.12)', borderRadius: 12, color: '#2c2f3a' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {PIE.map((p, i) => (
              <span key={p.name} className="flex items-center gap-1.5 text-xs text-muted">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} /> {p.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="text-muted text-sm mt-6">
        Tip: replace <code className="text-[var(--text)] font-medium">POWERBI_URL</code> in this page with your published report link to embed a live tile.
      </p>
    </div>
  )
}
