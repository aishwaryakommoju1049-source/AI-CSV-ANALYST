'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Rows3, Columns3, Hash, Database as DbIcon, Wand2, Brain, Terminal,
  BarChart3, Bot, ArrowRight, FileSpreadsheet, History, Activity, LogOut, X, ScanSearch, Rocket, Boxes, Code2, Braces,
} from 'lucide-react'
import KPICard from '@/components/KPICARD'
import UploadBox from '@/components/UploadBox'
import { clearSession, getSession } from '@/lib/session'
import { mockHistory, mockActivity, type UploadRecord } from '@/lib/mock'

const OPS = [
  { href: '/dashboard/data-collection', title: 'Data Collection', desc: 'Prompt a problem statement, collect data via scraping, surveys & repositories.', icon: ScanSearch },
  { href: '/dashboard/feature-engineering', title: 'Feature Engineering', desc: 'Encode, scale, impute & derive new columns.', icon: Wand2 },
  { href: '/dashboard/warehouse', title: 'Data Warehouse', desc: 'Model star schemas & load to warehouse.', icon: DbIcon },
  { href: '/dashboard/ml', title: 'ML Prediction', desc: 'Predict churn, behaviour & outcomes.', icon: Brain },
  { href: '/dashboard/mlops', title: 'MLOps', desc: 'Deploy, version, monitor models & track drift.', icon: Rocket },
  { href: '/dashboard/big-data', title: 'Big Data Technologies', desc: 'Hadoop, HDFS, MapReduce, Spark, Hive & Kafka.', icon: Boxes },
  { href: '/dashboard/python-analysis', title: 'Analysing Data using Python', desc: 'pandas, NumPy, Matplotlib & Seaborn — explore and visualize.', icon: Code2 },
  { href: '/dashboard/programming', title: 'Programming with Data', desc: 'Code in Python, R, MATLAB or Scala — notebook or in-browser IDE.', icon: Braces },
  { href: '/dashboard/sql', title: 'SQL / PostgreSQL', desc: 'Generate queries, open in PostgreSQL.', icon: Terminal },
  { href: '/dashboard/dashboards', title: 'Power BI Dashboards', desc: 'Build interactive BI dashboards.', icon: BarChart3 },
  { href: '/dashboard/assistant', title: 'AI Assistant', desc: 'Ask Llama / GPT about your data.', icon: Bot },
]

type Panel = null | 'docs' | 'activity'

export default function Overview() {
  const router = useRouter()
  const session = getSession()
  const [history, setHistory] = useState<UploadRecord[]>(mockHistory)
  const [panel, setPanel] = useState<Panel>(null)

  const onUploaded = (name: string) => {
    setHistory((h) => [
      { id: 'u_' + Math.floor(1000 + h.length), name, rows: 1000 + h.length * 7, cols: 12, sizeKb: 540, uploadedAt: 'just now', status: 'Ready' },
      ...h,
    ])
  }

  const logout = () => { clearSession(); router.replace('/login') }

  return (
    <div className="relative">
      {/* Top toolbar */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Welcome back, {session?.name?.split(' ')[0] ?? 'analyst'} 👋
          </h1>
          <p className="text-muted mt-1">Upload your raw data to get started — everything you run is tracked.</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <ToolbarButton icon={History} label="Document History" onClick={() => setPanel(panel === 'docs' ? null : 'docs')} active={panel === 'docs'} />
          <ToolbarButton icon={Activity} label="Activity History" onClick={() => setPanel(panel === 'activity' ? null : 'activity')} active={panel === 'activity'} />
          <button onClick={logout} className="glass card-hover rounded-xl px-3 py-2.5 text-sm flex items-center gap-2 text-red-500 hover:text-red-600">
            <LogOut size={16} /> <span className="hidden lg:inline">Log out</span>
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="flex flex-wrap gap-4 mb-8">
        <KPICard title="Total Rows" value="8,523" icon={Rows3} hint="+12% vs last load" />
        <KPICard title="Columns" value="12" icon={Columns3} />
        <KPICard title="Numeric Features" value="6" icon={Hash} />
        <KPICard title="Datasets Stored" value={history.length} icon={FileSpreadsheet} hint="this org" />
      </div>

      {/* Upload — the focus of this page */}
      <div className="max-w-5xl mx-auto">
        <UploadBox onUploaded={onUploaded} />

        {/* Features involved in the app, right under the upload box */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-1 text-center">What you can do with this data</h2>
          <p className="text-muted text-sm text-center mb-5">Pick a feature after uploading</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OPS.map((op, i) => (
              <motion.div key={op.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Link href={op.href} className="glass card-hover rounded-2xl p-5 flex flex-col h-full">
                  <div className="w-11 h-11 rounded-xl btn-grad grid place-items-center mb-3">
                    <op.icon size={20} />
                  </div>
                  <p className="font-semibold">{op.title}</p>
                  <p className="text-muted text-sm mt-1 flex-1">{op.desc}</p>
                  <span className="text-[var(--brand)] text-sm mt-3 flex items-center gap-1">Open <ArrowRight size={14} /></span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide-over panels for the top-right actions */}
      <AnimatePresence>
        {panel && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setPanel(null)}
              className="fixed inset-0 bg-black/20 z-40"
            />
            <motion.div
              initial={{ x: 360 }} animate={{ x: 0 }} exit={{ x: 360 }} transition={{ type: 'tween', duration: 0.22 }}
              className="fixed right-0 top-0 h-screen w-[360px] glass z-50 p-5 overflow-y-auto scroll-thin"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold flex items-center gap-2">
                  {panel === 'docs' ? <><History size={18} /> Document History</> : <><Activity size={18} /> Activity History</>}
                </h3>
                <button onClick={() => setPanel(null)} className="text-muted hover:text-[var(--text)]"><X size={18} /></button>
              </div>

              {panel === 'docs' ? (
                <div className="space-y-2">
                  {history.map((r) => (
                    <div key={r.id} className="glass rounded-xl p-3">
                      <div className="flex items-center gap-2 font-medium text-sm">
                        <FileSpreadsheet size={15} className="text-[var(--accent)]" /> {r.name}
                      </div>
                      <p className="text-muted text-xs mt-1">{r.rows.toLocaleString()} rows · {r.cols} cols · {(r.sizeKb / 1024).toFixed(1)} MB</p>
                      <p className="text-muted text-xs">{r.uploadedAt}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {mockActivity.map((a, i) => (
                    <div key={i} className="glass rounded-xl p-3">
                      <p className="text-sm font-medium">{a.action}</p>
                      <p className="text-muted text-xs mt-0.5">{a.detail}</p>
                      <p className="text-muted text-xs">{a.at}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function ToolbarButton({ icon: Icon, label, onClick, active }: { icon: typeof History; label: string; onClick: () => void; active: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`glass card-hover rounded-xl px-3 py-2.5 text-sm flex items-center gap-2 ${active ? 'border-[var(--brand)]/50 text-[var(--brand)]' : 'text-muted hover:text-[var(--text)]'}`}
    >
      <Icon size={16} /> <span className="hidden lg:inline">{label}</span>
    </button>
  )
}
