'use client'

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS: Record<string, string> = {
  Completed: '#10b981',
  Scheduled: '#6366f1',
  Cancelled: '#f43f5e',
  'No-show':  '#f59e0b',
}

export default function AppointmentStatusChart({ data }: { data: { status: string; count: number }[] }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-full">
      <h2 className="text-sm font-semibold text-slate-300 mb-4">Estado de citas</h2>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell key={entry.status} fill={COLORS[entry.status] ?? '#94a3b8'} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v) => [`${v} citas`, '']}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#cbd5e1' }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{v}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
