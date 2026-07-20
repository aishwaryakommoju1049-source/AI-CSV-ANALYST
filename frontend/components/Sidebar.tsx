'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, Wand2, Database, Brain,
  Terminal, BarChart3, Bot, LogOut, Sparkles, ScanSearch, Rocket, Boxes, Code2, Braces,
} from 'lucide-react'
import { clearSession, getSession } from '@/lib/session'

const NAV = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/data-collection', label: 'Data Collection', icon: ScanSearch },
  { href: '/dashboard/feature-engineering', label: 'Feature Engineering', icon: Wand2 },
  { href: '/dashboard/warehouse', label: 'Data Warehouse', icon: Database },
  { href: '/dashboard/ml', label: 'ML Prediction', icon: Brain },
  { href: '/dashboard/mlops', label: 'MLOps', icon: Rocket },
  { href: '/dashboard/big-data', label: 'Big Data Technologies', icon: Boxes },
  { href: '/dashboard/python-analysis', label: 'Analysing Data using Python', icon: Code2 },
  { href: '/dashboard/programming', label: 'Programming with Data', icon: Braces },
  { href: '/dashboard/sql', label: 'SQL / PostgreSQL', icon: Terminal },
  { href: '/dashboard/dashboards', label: 'Power BI Dashboards', icon: BarChart3 },
  { href: '/dashboard/assistant', label: 'AI Assistant', icon: Bot },
]

export default function Sidebar() {
  const path = usePathname()
  const router = useRouter()
  const session = getSession()

  const logout = () => {
    clearSession()
    router.replace('/login')
  }

  return (
    <aside className="glass hidden md:flex flex-col w-64 shrink-0 h-screen sticky top-0 p-4">
      <div className="flex items-center gap-2 text-lg font-bold px-2 py-3">
        <Sparkles className="text-[var(--accent)]" size={20} /> CSV Analyst
      </div>

      <nav className="mt-4 flex-1 space-y-1">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = path === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? 'bg-[var(--brand)]/12 text-[var(--brand)] border border-[var(--brand)]/40 font-medium'
                  : 'text-muted hover:text-[var(--text)] hover:bg-black/5'
              }`}
            >
              <Icon size={18} /> {label}
            </Link>
          )
        })}
      </nav>

      <div className="glass rounded-xl p-3 mt-2">
        <p className="text-sm font-semibold truncate">{session?.name ?? 'Guest'}</p>
        <p className="text-xs text-muted truncate">{session?.role}</p>
        <p className="text-xs text-muted truncate">{session?.company}</p>
        <button onClick={logout} className="mt-3 flex items-center gap-2 text-xs text-red-500 hover:text-red-600">
          <LogOut size={14} /> Sign out
        </button>
      </div>
    </aside>
  )
}
