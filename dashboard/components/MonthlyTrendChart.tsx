'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

const MONTH_LABELS: Record<string, string> = {
  '2023-01': 'Ene', '2023-02': 'Feb', '2023-03': 'Mar', '2023-04': 'Abr',
  '2023-05': 'May', '2023-06': 'Jun', '2023-07': 'Jul', '2023-08': 'Ago',
  '2023-09': 'Sep', '2023-10': 'Oct', '2023-11': 'Nov', '2023-12': 'Dic',
}

export default function MonthlyTrendChart({ data }: { data: { month: string; citas: number }[] }) {
  const formatted = data.map(d => ({ ...d, label: MONTH_LABELS[d.month] ?? d.month }))
  const avg = Math.round(data.reduce((s, d) => s + d.citas, 0) / data.length)

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-full">
      <h2 className="text-sm font-semibold text-slate-300 mb-4">Citas por mes — 2023</h2>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={formatted} margin={{ top: 4, right: 16, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} width={30} />
          <Tooltip
            formatter={(v) => [v, 'Citas']}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#cbd5e1' }}
          />
          <ReferenceLine y={avg} stroke="#6366f1" strokeDasharray="4 4" label={{ value: `Prom. ${avg}`, fill: '#6366f1', fontSize: 11 }} />
          <Line
            type="monotone"
            dataKey="citas"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={{ fill: '#6366f1', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
