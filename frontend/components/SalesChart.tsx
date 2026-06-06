'use client'

import {
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from 'recharts'

type Props = { data: { name: string; value: number }[]; title?: string }

export default function SalesChart({ data, title = 'Trend' }: Props) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-semibold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9d8cff" stopOpacity={0.65} />
              <stop offset="100%" stopColor="#9d8cff" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(38,40,70,0.08)" />
          <XAxis dataKey="name" stroke="#93a0b5" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#93a0b5" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{ background: '#ffffff', border: '1px solid rgba(38,40,70,0.12)', borderRadius: 12, color: '#2c2f3a' }}
          />
          <Area type="monotone" dataKey="value" stroke="#9d8cff" strokeWidth={2} fill="url(#g)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
