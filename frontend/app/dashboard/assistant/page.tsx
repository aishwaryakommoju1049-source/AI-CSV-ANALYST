'use client'

import { useState } from 'react'
import { Bot, Send, User } from 'lucide-react'
import PageHeader from '@/components/PageHeader'

const MODELS = [
  { id: 'llama3', label: 'Llama 3 70B', tag: 'local · free' },
  { id: 'gpt4o', label: 'GPT-4o', tag: 'OpenAI' },
  { id: 'mistral', label: 'Mistral Large', tag: 'fast' },
]

const SUGGESTIONS = [
  'Which item type drives the most sales?',
  'Find outliers in Outlet_Sales',
  'Suggest 3 new features to engineer',
  'Write SQL for monthly revenue by outlet',
]

type Msg = { role: 'user' | 'ai'; text: string }

export default function Assistant() {
  const [model, setModel] = useState(MODELS[0].id)
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'ai', text: 'Hi! I can analyse your dataset, explain trends, engineer features and write SQL. Ask me anything.' },
  ])
  const [busy, setBusy] = useState(false)

  const send = (text: string) => {
    if (!text.trim()) return
    setMsgs((m) => [...m, { role: 'user', text }])
    setInput('')
    setBusy(true)
    setTimeout(() => {
      const name = MODELS.find((m) => m.id === model)?.label
      setMsgs((m) => [...m, {
        role: 'ai',
        text: `(${name}) Based on BlinkIT-Grocery-Data: Dairy and Snacks contribute ~56% of total Outlet_Sales, and Medium-size outlets outperform Small ones by ~31%. I'd recommend engineering an "Outlet_Age" feature and one-hot encoding Item_Type before modelling.`,
      }])
      setBusy(false)
    }, 900)
  }

  return (
    <div className="h-full flex flex-col">
      <PageHeader
        title="AI Assistant"
        subtitle="Chat about your data. Switch between Llama, GPT and Mistral."
        right={
          <select value={model} onChange={(e) => setModel(e.target.value)} className="glass rounded-xl px-3 py-2.5 text-sm outline-none">
            {MODELS.map((m) => <option key={m.id} value={m.id} className="bg-white">{m.label} — {m.tag}</option>)}
          </select>
        }
      />

      <div className="glass rounded-2xl flex-1 flex flex-col overflow-hidden min-h-[420px]">
        <div className="flex-1 overflow-y-auto scroll-thin p-5 space-y-4">
          {msgs.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 ${m.role === 'user' ? 'bg-black/5 text-[var(--text)]' : 'btn-grad'}`}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`rounded-2xl px-4 py-2.5 max-w-[75%] text-sm leading-relaxed ${m.role === 'user' ? 'bg-[var(--brand)]/20' : 'glass'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {busy && <p className="text-muted text-sm pl-11 animate-pulse">Thinking…</p>}
        </div>

        <div className="px-5 pt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => send(s)} className="glass rounded-full px-3 py-1 text-xs text-muted hover:text-[var(--text)]">{s}</button>
          ))}
        </div>

        <div className="p-4 flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send(input)}
            placeholder="Ask about your dataset…"
            className="flex-1 bg-white border border-[var(--panel-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--brand)]"
          />
          <button onClick={() => send(input)} className="btn-grad rounded-xl px-5 font-semibold flex items-center gap-2"><Send size={18} /></button>
        </div>
      </div>
    </div>
  )
}
