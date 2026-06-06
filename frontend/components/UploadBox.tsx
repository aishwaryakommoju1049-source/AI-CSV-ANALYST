'use client'

import { useState } from 'react'
import { UploadCloud, FileSpreadsheet, CheckCircle2, FileText, Image, Video, Music, Braces, Database } from 'lucide-react'

const FORMATS = [
  { icon: FileSpreadsheet, label: 'CSV / Excel' },
  { icon: Braces, label: 'JSON / Parquet' },
  { icon: Database, label: 'SQL dumps' },
  { icon: FileText, label: 'PDF / Docs' },
  { icon: Image, label: 'Images' },
  { icon: Video, label: 'Videos' },
  { icon: Music, label: 'Audio' },
]

export default function UploadBox({ onUploaded }: { onUploaded?: (name: string) => void }) {
  const [drag, setDrag] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [done, setDone] = useState(false)

  const pick = (f?: File | null) => {
    if (!f) return
    setFile(f)
    setDone(false)
    // UI-only: pretend to process, then mark ready.
    setTimeout(() => {
      setDone(true)
      onUploaded?.(f.name)
    }, 900)
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]) }}
      className={`glass rounded-3xl border-2 border-dashed p-10 md:p-16 text-center min-h-[420px] flex flex-col items-center justify-center transition ${
        drag ? 'border-[var(--brand)] bg-[var(--brand)]/10 scale-[1.01]' : 'border-[var(--panel-border)]'
      }`}
    >
      <div className="mx-auto w-24 h-24 rounded-3xl btn-grad grid place-items-center mb-6 floaty">
        <UploadCloud size={44} />
      </div>

      {!file ? (
        <>
          <p className="text-2xl md:text-3xl font-bold">Drop any dataset here</p>
          <p className="text-muted mt-2 text-base">
            Structured <span className="text-[var(--text)]">or</span> unstructured — we accept it all. Up to 2 GB.
          </p>
        </>
      ) : (
        <div className="flex items-center justify-center gap-2 text-lg">
          <FileSpreadsheet size={22} className="text-[var(--accent)]" />
          <span className="font-medium">{file.name}</span>
          {done && <CheckCircle2 size={22} className="text-emerald-600" />}
        </div>
      )}

      <label className="inline-block mt-7">
        <input type="file" accept="*/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
        <span className="btn-grad cursor-pointer rounded-xl px-7 py-3.5 text-base font-semibold inline-block">
          {file ? 'Choose another file' : 'Browse files'}
        </span>
      </label>

      {done && <p className="text-emerald-600 mt-4">Uploaded & profiled — ready to analyse.</p>}

      {/* Accepted format suggestions */}
      <div className="mt-9 w-full">
        <p className="text-muted text-xs uppercase tracking-wide mb-3">Supported formats</p>
        <div className="flex flex-wrap justify-center gap-2">
          {FORMATS.map((f) => (
            <span key={f.label} className="glass rounded-full px-3 py-1.5 text-sm text-muted flex items-center gap-1.5">
              <f.icon size={15} className="text-[var(--brand)]" /> {f.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
