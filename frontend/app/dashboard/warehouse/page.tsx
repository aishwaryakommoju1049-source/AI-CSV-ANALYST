'use client'

import { useState } from 'react'
import { Database, Boxes, Upload, Server } from 'lucide-react'
import PageHeader from '@/components/PageHeader'

export default function Warehouse() {
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const load = () => { setLoading(true); setLoaded(false); setTimeout(() => { setLoading(false); setLoaded(true) }, 1100) }

  return (
    <div>
      <PageHeader title="Data Warehouse" subtitle="Model a star schema from your dataset and load it into your warehouse (Snowflake / BigQuery / Postgres)." />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Schema visual */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <h3 className="font-semibold mb-5 flex items-center gap-2"><Boxes size={18} /> Star schema</h3>
          <div className="flex flex-col items-center gap-4">
            <div className="w-full max-w-sm rounded-xl btn-grad p-4 text-center">
              <p className="font-bold">fact_sales</p>
              <p className="text-xs opacity-80">outlet_sales · qty · item_id · outlet_id · date_id</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
              {['dim_item', 'dim_outlet', 'dim_date', 'dim_fat_content'].map((d) => (
                <div key={d} className="glass rounded-xl p-3 text-center">
                  <Database size={16} className="mx-auto text-[var(--accent)]" />
                  <p className="text-sm mt-1 font-medium">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Connection */}
        <div className="glass rounded-2xl p-6 space-y-3">
          <h3 className="font-semibold flex items-center gap-2"><Server size={18} /> Warehouse connection</h3>
          {[
            { l: 'Host', v: 'warehouse.acme.internal' },
            { l: 'Database', v: 'analytics_prod' },
            { l: 'Schema', v: 'public' },
          ].map((f) => (
            <label key={f.l} className="block">
              <span className="text-muted text-sm">{f.l}</span>
              <input defaultValue={f.v} className="w-full mt-1 bg-white border border-[var(--panel-border)] rounded-lg px-3 py-2 outline-none focus:border-[var(--brand)]" />
            </label>
          ))}
          <button onClick={load} disabled={loading} className="btn-grad w-full rounded-xl py-3 font-semibold flex items-center justify-center gap-2 disabled:opacity-60">
            <Upload size={18} /> {loading ? 'Loading…' : 'Load to warehouse'}
          </button>
          {loaded && <p className="text-emerald-600 text-sm">✓ 8,523 rows loaded into fact_sales + 4 dimensions.</p>}
        </div>
      </div>
    </div>
  )
}
