'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, ExternalLink, Play, TerminalSquare, NotebookPen, Trash2 } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { LANGS, type LangKey } from '../langs'

type Mode = 'choose' | 'editor'

export default function LanguagePage() {
  const params = useParams<{ lang: string }>()
  const key = String(params.lang) as LangKey
  const lang = LANGS[key]

  const [mode, setMode] = useState<Mode>('choose')
  const [code, setCode] = useState('')
  const [output, setOutput] = useState<string[]>([])
  const [busy, setBusy] = useState(false)

  if (!lang) {
    return (
      <div>
        <PageHeader title="Unknown language" subtitle="Pick a supported language." />
        <Link href="/dashboard/programming" className="text-[var(--brand)] flex items-center gap-1"><ArrowLeft size={16} /> Back</Link>
      </div>
    )
  }

  const startEditor = () => {
    if (!code) setCode(lang.sample)
    setMode('editor')
    setOutput([])
  }

  // Mock runner — no real kernel; simulates an execution log so the IDE feels live.
  const run = () => {
    setBusy(true)
    setOutput([])
    const lines = code.split('\n').filter((l) => l.trim() && !l.trim().startsWith(lang.comment))
    setTimeout(() => {
      setBusy(false)
      setOutput([
        `▶ Running ${lang.name} (${lines.length} statements)…`,
        ...lines.slice(0, 6).map((l) => `… ${l.trim()}`),
        '',
        '✓ Finished — connect a backend kernel to see real output.',
      ])
    }, 900)
  }

  return (
    <div>
      <Link href="/dashboard/programming" className="text-muted hover:text-[var(--text)] text-sm flex items-center gap-1 mb-3">
        <ArrowLeft size={15} /> Programming with Data
      </Link>

      <PageHeader title={`Data Analysis in ${lang.name}`} subtitle={`Choose how you want to work — open ${lang.tool}, or code in the browser.`} />

      {mode === 'choose' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {/* External notebook / IDE */}
          <a href={lang.toolUrl} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-6 flex flex-col h-full">
            <div className="w-12 h-12 rounded-xl btn-grad grid place-items-center mb-3"><NotebookPen size={22} /></div>
            <p className="font-semibold text-lg">Open {lang.tool}</p>
            <p className="text-muted text-sm mt-1 flex-1">Launch the native {lang.name} notebook / IDE in a new tab.</p>
            <span className="text-[var(--brand)] text-sm mt-3 flex items-center gap-1">Launch <ExternalLink size={14} /></span>
          </a>

          {/* In-browser editor */}
          <button onClick={startEditor} className="glass card-hover rounded-2xl p-6 flex flex-col h-full text-left">
            <div className="w-12 h-12 rounded-xl btn-grad grid place-items-center mb-3"><TerminalSquare size={22} /></div>
            <p className="font-semibold text-lg">In-browser editor</p>
            <p className="text-muted text-sm mt-1 flex-1">Write and run {lang.name} right here — no install needed.</p>
            <span className="text-[var(--brand)] text-sm mt-3 flex items-center gap-1">Open editor <ArrowLeft size={14} className="rotate-180" /></span>
          </button>
        </div>
      )}

      {mode === 'editor' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <button onClick={() => setMode('choose')} className="text-muted hover:text-[var(--text)] text-sm flex items-center gap-1">
              <ArrowLeft size={15} /> Back to options
            </button>
            <div className="flex items-center gap-2">
              <a href={lang.toolUrl} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-xl px-3 py-2 text-sm flex items-center gap-2 text-muted hover:text-[var(--text)]">
                <ExternalLink size={15} /> {lang.tool}
              </a>
              <button onClick={() => { setCode(''); setOutput([]) }} className="glass card-hover rounded-xl px-3 py-2 text-sm flex items-center gap-2 text-muted hover:text-[var(--text)]">
                <Trash2 size={15} /> Clear
              </button>
              <button onClick={run} disabled={busy} className="btn-grad rounded-xl px-4 py-2 text-sm font-semibold flex items-center gap-2 disabled:opacity-60">
                <Play size={16} /> {busy ? 'Running…' : 'Run'}
              </button>
            </div>
          </div>

          {/* Editor */}
          <div className="glass rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-[var(--panel-border)] text-xs text-muted">
              <TerminalSquare size={14} /> {lang.name.toLowerCase()}.{key === 'python' ? 'py' : key === 'r' ? 'R' : key === 'matlab' ? 'm' : 'scala'}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              rows={14}
              className="w-full bg-[#1e1f2b] text-[#d6dbf5] font-mono text-sm p-4 outline-none resize-y scroll-thin"
              placeholder={`Write ${lang.name} here…`}
            />
          </div>

          {/* Output console */}
          <div className="glass rounded-2xl p-4">
            <p className="text-xs text-muted mb-2 flex items-center gap-2"><TerminalSquare size={14} /> Output</p>
            <pre className="rounded-xl bg-[#14151d] text-[#9fe6c4] font-mono text-sm p-4 min-h-[96px] overflow-x-auto scroll-thin whitespace-pre-wrap">
{output.length ? output.join('\n') : (busy ? 'Executing…' : 'Run your code to see output here.')}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}
