'use client'

import { useState } from 'react'
import { Terminal, Sparkles, ExternalLink, Copy, Check } from 'lucide-react'
import PageHeader from '@/components/PageHeader'

// Where "open in PostgreSQL" points — your pgAdmin / web SQL console.
const PG_CONSOLE_URL = 'https://www.pgadmin.org/'

const SAMPLE = `SELECT
  o.outlet_size,
  i.item_type,
  ROUND(SUM(f.outlet_sales), 2) AS total_sales,
  COUNT(*)                       AS n_orders
FROM fact_sales f
JOIN dim_outlet o ON o.outlet_id = f.outlet_id
JOIN dim_item   i ON i.item_id   = f.item_id
GROUP BY o.outlet_size, i.item_type
ORDER BY total_sales DESC
LIMIT 20;`

export default function SqlPage() {
  const [prompt, setPrompt] = useState('Top selling item types by outlet size')
  const [sql, setSql] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => setSql(SAMPLE)
  const copy = () => { navigator.clipboard.writeText(sql); setCopied(true); setTimeout(() => setCopied(false), 1500) }

  return (
    <div>
      <PageHeader
        title="SQL / PostgreSQL"
        subtitle="Describe what you need in plain English — we generate the SQL. Run it directly in your PostgreSQL console."
        right={
          <a href={PG_CONSOLE_URL} target="_blank" rel="noreferrer" className="btn-grad rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center gap-2">
            <ExternalLink size={16} /> Open in PostgreSQL
          </a>
        }
      />

      <div className="glass rounded-2xl p-6 mb-6">
        <label className="text-muted text-sm flex items-center gap-2 mb-2"><Sparkles size={16} /> Ask in natural language</label>
        <div className="flex flex-col md:flex-row gap-3">
          <input value={prompt} onChange={(e) => setPrompt(e.target.value)} className="flex-1 bg-white border border-[var(--panel-border)] rounded-lg px-4 py-3 outline-none focus:border-[var(--brand)]" placeholder="e.g. monthly revenue per region for 2026" />
          <button onClick={generate} className="btn-grad rounded-xl px-5 py-3 font-semibold flex items-center justify-center gap-2"><Terminal size={18} /> Generate SQL</button>
        </div>
      </div>

      {sql && (
        <div className="glass rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--panel-border)]">
            <span className="text-muted text-sm">generated_query.sql</span>
            <button onClick={copy} className="text-sm text-muted hover:text-[var(--text)] flex items-center gap-1.5">
              {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />} {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-5 text-sm overflow-auto scroll-thin text-[#d7e3ff] bg-[#1d2030] leading-relaxed">{sql}</pre>
          <div className="px-5 py-4 border-t border-[var(--panel-border)] flex items-center justify-between flex-wrap gap-3">
            <p className="text-muted text-sm">Connected to <span className="text-[var(--text)] font-medium">analytics_prod</span> · public schema</p>
            <a href={PG_CONSOLE_URL} target="_blank" rel="noreferrer" className="text-[var(--brand)] text-sm flex items-center gap-1.5">
              Run in PostgreSQL <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
