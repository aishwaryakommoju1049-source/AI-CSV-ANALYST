'use client'

import { useState } from 'react'
import { ScanSearch, Sparkles, Globe, ClipboardList, Database, Webhook, Plus, Check } from 'lucide-react'
import PageHeader from '@/components/PageHeader'

// The four ways a data scientist collects data for a problem statement.
const METHODS = [
  { key: 'scrape', label: 'Web Scraping', icon: Globe, detail: 'Crawl relevant websites & extract structured tables.' },
  { key: 'survey', label: 'Online Surveys', icon: ClipboardList, detail: 'Generate & distribute survey forms, gather responses.' },
  { key: 'repos', label: 'Dataset Repositories', icon: Database, detail: 'Pull from Kaggle, UCI, data.gov, Hugging Face.' },
  { key: 'apis', label: 'Public APIs', icon: Webhook, detail: 'Fetch live data from open REST / GraphQL APIs.' },
]

type Found = { method: string; name: string; source: string; desc: string; rows: string; match: number }

// UI-only mock of what each method would return for the prompt.
const RESULTS: Found[] = [
  { method: 'scrape', name: 'Scraped: Grocery prices (BigBasket)', source: 'web scrape · 312 pages', desc: 'Item name, MRP, category, availability extracted from product pages.', rows: '18.2k', match: 95 },
  { method: 'scrape', name: 'Scraped: Store locations & ratings', source: 'web scrape · Google listings', desc: 'Outlet address, size, rating and review counts.', rows: '1.1k', match: 86 },
  { method: 'survey', name: 'Survey: Shopper preferences', source: 'online survey · 5 questions', desc: 'Auto-built form on buying habits, frequency & spend. 0 responses yet.', rows: 'live', match: 90 },
  { method: 'repos', name: 'Retail Grocery Sales 2024', source: 'Kaggle', desc: 'Item-level sales across 50 outlets with weight, MRP and category.', rows: '12.4k', match: 96 },
  { method: 'repos', name: 'Supermarket Customer Behaviour', source: 'UCI ML Repo', desc: 'Basket transactions with loyalty, visit frequency and spend.', rows: '45.1k', match: 91 },
  { method: 'apis', name: 'Weather signals by region', source: 'OpenWeather API', desc: 'Daily temperature & rainfall to join with footfall/sales.', rows: 'live', match: 82 },
]

const EXAMPLES = [
  'Predict grocery outlet sales from item & store attributes',
  'Customer churn for a subscription business',
  'Demand forecasting for retail inventory',
  'Sentiment from product reviews',
]

export default function DataCollection() {
  const [prompt, setPrompt] = useState('Predict grocery outlet sales from item & store attributes')
  const [methods, setMethods] = useState<Record<string, boolean>>({ scrape: true, survey: true, repos: true, apis: true })
  const [busy, setBusy] = useState(false)
  const [results, setResults] = useState<Found[]>([])
  const [added, setAdded] = useState<Record<string, boolean>>({})

  const toggle = (k: string) => setMethods((m) => ({ ...m, [k]: !m[k] }))

  const collect = (text?: string) => {
    const q = text ?? prompt
    if (!q.trim()) return
    if (text) setPrompt(text)
    setBusy(true)
    setResults([])
    setTimeout(() => {
      setResults(RESULTS.filter((r) => methods[r.method]))
      setBusy(false)
    }, 1200)
  }

  const activeMethods = METHODS.filter((m) => methods[m.key]).map((m) => m.label)

  return (
    <div>
      <PageHeader
        title="Data Collection"
        subtitle="Describe your problem statement — the AI collects data for it across web scraping, online surveys, dataset repositories and public APIs, the way a data scientist would."
      />

      {/* Prompt */}
      <div className="glass rounded-2xl p-6 mb-6">
        <label className="text-muted text-sm flex items-center gap-2 mb-2"><Sparkles size={16} /> Describe the problem you need data for</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          placeholder="e.g. I need data to predict customer churn for a telecom company…"
          className="w-full bg-white border border-[var(--panel-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--brand)] resize-none"
        />
        <div className="flex flex-wrap gap-2 mt-3">
          {EXAMPLES.map((ex) => (
            <button key={ex} onClick={() => collect(ex)} className="glass rounded-full px-3 py-1 text-xs text-muted hover:text-[var(--text)]">{ex}</button>
          ))}
        </div>

        {/* Collection methods */}
        <p className="text-muted text-sm mt-5 mb-2">Collection methods</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {METHODS.map((m) => (
            <button
              key={m.key}
              onClick={() => toggle(m.key)}
              className={`glass card-hover rounded-xl p-4 text-left flex gap-3 ${methods[m.key] ? 'border-[var(--brand)]/50' : 'opacity-70'}`}
            >
              <span className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${methods[m.key] ? 'btn-grad' : 'border border-[var(--panel-border)] text-muted'}`}>
                <m.icon size={18} />
              </span>
              <span>
                <span className="font-medium text-sm flex items-center gap-1">{m.label} {methods[m.key] && <Check size={13} className="text-emerald-600" />}</span>
                <span className="text-muted text-xs">{m.detail}</span>
              </span>
            </button>
          ))}
        </div>

        <button onClick={() => collect()} disabled={busy || activeMethods.length === 0} className="btn-grad rounded-xl px-6 py-3 font-semibold mt-5 flex items-center gap-2 disabled:opacity-60">
          <ScanSearch size={18} /> {busy ? 'Collecting…' : 'Collect data'}
        </button>
      </div>

      {busy && (
        <div className="glass rounded-2xl p-6 text-muted flex items-center gap-2">
          <Globe size={18} className="animate-pulse" /> Running {activeMethods.join(' · ')} for your problem statement…
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          <p className="text-muted text-sm">{results.length} data sources collected · ranked by relevance</p>
          {results.map((r) => {
            const m = METHODS.find((x) => x.key === r.method)!
            return (
              <div key={r.name} className="glass card-hover rounded-2xl p-5 flex items-center gap-4 flex-wrap">
                <div className="w-11 h-11 rounded-xl btn-grad grid place-items-center shrink-0"><m.icon size={20} /></div>
                <div className="flex-1 min-w-[220px]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold">{r.name}</p>
                    <span className="text-xs glass rounded-full px-2 py-0.5 text-muted">{m.label}</span>
                  </div>
                  <p className="text-muted text-sm mt-0.5">{r.desc}</p>
                  <p className="text-muted text-xs mt-1">{r.source} · {r.rows} rows</p>
                </div>
                <span className="rounded-full bg-emerald-500/15 text-emerald-700 px-2.5 py-0.5 text-xs">{r.match}% match</span>
                <button
                  onClick={() => setAdded((a) => ({ ...a, [r.name]: true }))}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold flex items-center gap-1.5 ${added[r.name] ? 'glass text-emerald-600' : 'btn-grad'}`}
                >
                  {added[r.name] ? <><Check size={16} /> Added</> : <><Plus size={16} /> Add to workspace</>}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
