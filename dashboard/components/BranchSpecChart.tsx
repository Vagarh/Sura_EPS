'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const BRANCH_COLORS = ['#38bdf8', '#818cf8', '#34d399']
const SPEC_COLORS   = ['#fb923c', '#a78bfa', '#f472b6']

export default function BranchSpecChart({
  specData,
  branchData,
}: {
  specData: { spec: string; count: number }[]
  branchData: { branch: string; count: number }[]
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <h2 className="text-sm font-semibold text-slate-300 mb-4">Citas por sede y especialidad</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-slate-500 mb-2">Por sede</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={branchData} layout="vertical" margin={{ left: 4, right: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="branch" tick={{ fill: '#cbd5e1', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
              <Tooltip
                formatter={(v) => [v, 'Citas']}
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {branchData.map((_, i) => <Cell key={i} fill={BRANCH_COLORS[i % BRANCH_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-2">Por especialidad</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={specData} layout="vertical" margin={{ left: 4, right: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="spec" tick={{ fill: '#cbd5e1', fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
              <Tooltip
                formatter={(v) => [v, 'Citas']}
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {specData.map((_, i) => <Cell key={i} fill={SPEC_COLORS[i % SPEC_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
