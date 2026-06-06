import type { LucideIcon } from 'lucide-react'

type Props = {
  title: string
  value: string | number
  icon?: LucideIcon
  hint?: string
}

export default function KPICard({ title, value, icon: Icon, hint }: Props) {
  return (
    <div className="glass card-hover rounded-2xl p-5 flex-1 min-w-[180px]">
      <div className="flex items-center justify-between">
        <span className="text-muted text-sm">{title}</span>
        {Icon && <Icon size={18} className="text-[var(--brand)]" />}
      </div>
      <p className="text-3xl font-bold mt-2">{value}</p>
      {hint && <p className="text-xs text-[var(--accent)] mt-1">{hint}</p>}
    </div>
  )
}
