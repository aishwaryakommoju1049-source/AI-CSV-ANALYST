'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Building2, Mail, ShieldCheck, User } from 'lucide-react'
import { saveSession } from '@/lib/session'
import { ROLES } from '@/lib/mock'

// Treat free mailboxes as "not an organization address".
const FREE = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'proton.me']

// Right-side artwork. Swap for your own data-science image (URL or /public path).
const RIGHT_IMAGE =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80'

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
    <div className="paper min-h-screen grid lg:grid-cols-2">
      {/* Left — form */}
      <div className="flex flex-col px-8 py-8 sm:px-14 lg:px-20">
        <div className="serif-display text-xl font-bold tracking-tight">• CSV Analyst</div>

        <div className="flex flex-1 items-center">
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={submit}
            className="w-full max-w-md"
          >
            <h1 className="serif-display text-5xl font-extrabold leading-none">Welcome back!</h1>
            <p className="serif mt-3 text-lg text-ink-soft">Turn raw CSVs into decisions.</p>

            <div className="mt-10 space-y-5">
              <Field icon={<User size={16} />} label="Full name">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Aishwarya R" className="field-input" />
              </Field>

              <Field icon={<Building2 size={16} />} label="Company">
                <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Acme Analytics" className="field-input" />
              </Field>

              <Field icon={<ShieldCheck size={16} />} label="Role">
                <select value={role} onChange={(e) => setRole(e.target.value)} className="field-input">
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
              </Field>

              <Field icon={<Mail size={16} />} label="Organization email">
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="field-input" />
              </Field>
            </div>

            {error && <p className="serif mt-3 text-sm text-red-700">{error}</p>}

            <button disabled={loading} className="btn-ink mt-7 w-full rounded-md py-3.5 text-lg disabled:opacity-60">
              {loading ? 'Signing in…' : 'Log in'}
            </button>

            <div className="my-6 h-px w-full bg-[var(--paper-line)]" />

            <p className="serif text-sm text-ink-soft flex items-center gap-2">
              <ShieldCheck size={15} /> SSO-ready · organization access only
            </p>
          </motion.form>
        </div>
      </div>

      {/* Right — artwork */}
      <div className="relative hidden lg:block overflow-hidden bg-[#dfe3d8]">
        <img src={RIGHT_IMAGE} alt="Data science workspace" className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[var(--paper)]/35" />
      </div>

      <style>{`
        .paper {
          background: var(--paper);
          color: var(--ink);
        }
        :root {
          --paper: #efece3;
          --paper-line: #cfc9bb;
          --paper-border: #cbc4b4;
          --ink: #2b2a27;
          --ink-soft: #847f73;
        }
        .text-ink-soft { color: var(--ink-soft); }
        .serif { font-family: 'EB Garamond', Georgia, 'Times New Roman', serif; }
        .serif-display { font-family: 'Playfair Display', Georgia, serif; color: var(--ink); }
        h1.serif-display { font-family: 'Playfair Display', Georgia, serif; }

        .field-label {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 1.05rem;
          color: var(--ink);
        }
        .field-input {
          width: 100%;
          background: rgba(255,255,255,0.45);
          border: 1px solid var(--paper-border);
          border-radius: 8px;
          padding: 12px 14px 12px 38px;
          color: var(--ink);
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 1.02rem;
          outline: none;
          transition: border-color .15s ease, background .15s ease;
        }
        .field-input::placeholder { color: #a7a294; }
        .field-input:focus { border-color: var(--ink); background: rgba(255,255,255,0.7); }

        .btn-ink {
          background: #1c1c1a;
          color: #f3f1ea;
          font-family: 'EB Garamond', Georgia, serif;
          letter-spacing: .02em;
          transition: background .15s ease, transform .1s ease;
        }
        .btn-ink:hover { background: #000; }
        .btn-ink:active { transform: scale(.99); }
      `}</style>
    </div>
  )
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="field-label mb-1.5 block">{label}</span>
      <span className="relative block">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-soft)]">{icon}</span>
        {children}
      </span>
    </label>
  )
}
