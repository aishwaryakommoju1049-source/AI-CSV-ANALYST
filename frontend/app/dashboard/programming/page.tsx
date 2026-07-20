'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Braces } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import { LANGS, LANG_ORDER } from './langs'

export default function ProgrammingHub() {
  return (
    <div>
      <PageHeader title="Programming with Data" subtitle="Pick a language to analyse your data — open a notebook / IDE, or code right here in the browser." />

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {LANG_ORDER.map((key, i) => {
          const l = LANGS[key]
          return (
            <motion.div key={key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link href={`/dashboard/programming/${key}`} className="glass card-hover rounded-2xl p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl btn-grad grid place-items-center text-lg font-bold">{l.badge}</div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--brand)]/15 text-[var(--brand)]">{l.tool}</span>
                </div>
                <p className="font-semibold text-lg">Data Analysis in {l.name}</p>
                <p className="text-muted text-sm mt-1 flex-1">{l.desc}</p>
                <span className="text-[var(--brand)] text-sm mt-3 flex items-center gap-1">Open <ArrowRight size={14} /></span>
              </Link>
            </motion.div>
          )
        })}
      </div>

      <p className="text-muted text-sm mt-6 flex items-center gap-2">
        <Braces size={15} /> Each language lets you choose its native notebook/IDE or an in-browser editor.
      </p>
    </div>
  )
}
