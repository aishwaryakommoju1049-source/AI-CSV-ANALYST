'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Building2, Mail, ShieldCheck, Sparkles, User } from 'lucide-react'
import { saveSession } from '@/lib/session'
import { ROLES } from '@/lib/mock'

// Treat free mailboxes as "not an organization address".
const FREE = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'proton.me']

export default function LoginPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState(ROLES[0])
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!name.trim() || !company.trim()) return setError('Enter your name and company.')
    if (!ok) return setError('Enter a valid email address.')
    const domain = email.split('@')[1].toLowerCase()
    if (FREE.includes(domain)) return setError('Use your organization email — personal mailboxes are not allowed.')

    setLoading(true)
    saveSession({ name: name.trim(), company: company.trim(), role, email: email.trim() })
    setTimeout(() => router.push('/dashboard'), 500)
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left — brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[var(--brand)]/20 blur-3xl floaty" />
        <div className="flex items-center gap-2 text-xl font-bold">
          <Sparkles className="text-[var(--accent)]" size={22} />
          CSV Analyst
        </div>
        <div>
          <h1 className="text-5xl font-extrabold leading-tight">
            Turn raw CSVs into <span className="gradient-text">decisions</span>.
          </h1>
          <p className="mt-5 text-muted max-w-md text-lg">
            Upload data, engineer features, predict behaviour, auto-generate SQL and ship
            interactive Power BI dashboards — all in one AI workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {['Feature Engineering', 'ML Prediction', 'NL → SQL', 'Power BI', 'Llama AI'].map((t) => (
              <span key={t} className="glass rounded-full px-3 py-1 text-sm text-muted">{t}</span>
            ))}
          </div>
        </div>
        <p className="text-muted text-sm flex items-center gap-2">
          <ShieldCheck size={16} /> SSO-ready · organization access only
        </p>
      </div>

      {/* Right — form */}
      <div className="flex items-center justify-center p-6">
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={submit}
          className="glass w-full max-w-md rounded-3xl p-8"
        >
          <div className="lg:hidden flex items-center gap-2 text-xl font-bold mb-6">
            <Sparkles className="text-[var(--accent)]" size={20} /> CSV Analyst
          </div>
          <h2 className="text-2xl font-bold">Sign in to your workspace</h2>
          <p className="text-muted mt-1 mb-6 text-sm">Use your company name, role and organization email.</p>

          <Field icon={<User size={16} />} label="Full name">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Aishwarya R" className="field-input" />
          </Field>

          <Field icon={<Building2 size={16} />} label="Company">
            <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Acme Analytics" className="field-input" />
          </Field>

          <Field icon={<ShieldCheck size={16} />} label="Role">
            <select value={role} onChange={(e) => setRole(e.target.value)} className="field-input">
              {ROLES.map((r) => <option key={r} className="bg-white">{r}</option>)}
            </select>
          </Field>

          <Field icon={<Mail size={16} />} label="Organization email">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="field-input" />
          </Field>

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <button disabled={loading} className="btn-grad w-full rounded-xl py-3 font-semibold mt-6 disabled:opacity-60">
            {loading ? 'Signing in…' : 'Enter workspace →'}
          </button>
          <p className="text-center text-muted text-xs mt-4">
            By continuing you agree to your organization’s data policy.
          </p>
        </motion.form>
      </div>

      <style>{`
        .field-input {
          width: 100%;
          background: #ffffff;
          border: 1px solid var(--panel-border);
          border-radius: 12px;
          padding: 10px 12px;
          color: var(--text);
          outline: none;
        }
        .field-input:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(124,108,240,0.15); }
      `}</style>
    </div>
  )
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="block mb-4">
      <span className="flex items-center gap-2 text-sm text-muted mb-1.5">{icon} {label}</span>
      {children}
    </label>
  )
}
