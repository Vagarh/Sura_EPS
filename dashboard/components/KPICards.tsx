'use client'

interface KPIs {
  total_appointments: number
  total_patients: number
  total_doctors: number
  cancelled_pct: number
  noshow_pct: number
  completed_pct: number
  total_cost: number
  avg_cost_per_treatment: number
}

function fmt(n: number) {
  return n.toLocaleString('es-CO')
}

function Card({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: string }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">{label}</p>
      <p className={`text-2xl font-bold ${accent ?? 'text-white'}`}>{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </div>
  )
}

export default function KPICards({ kpis }: { kpis: KPIs }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card label="Total citas" value={fmt(kpis.total_appointments)} sub="Período 2023" />
      <Card label="Pacientes" value={fmt(kpis.total_patients)} sub={`${kpis.total_doctors} médicos`} />
      <Card label="Tasa de cancelación" value={`${kpis.cancelled_pct}%`} accent="text-rose-400" sub={`No-show: ${kpis.noshow_pct}%`} />
      <Card label="Completadas" value={`${kpis.completed_pct}%`} accent="text-emerald-400" sub="Citas atendidas" />
      <Card label="Costo total tratamientos" value={`$${fmt(kpis.total_cost)}`} sub="Todos los procedimientos" />
      <Card label="Costo promedio / tratamiento" value={`$${fmt(kpis.avg_cost_per_treatment)}`} accent="text-indigo-300" />
      <Card label="Ausentismo (cancel + no-show)" value={`${(kpis.cancelled_pct + kpis.noshow_pct).toFixed(1)}%`} accent="text-amber-400" sub="Impacto operativo" />
      <Card label="Tasa de atención efectiva" value={`${kpis.completed_pct}%`} sub="Citas completadas / total" accent="text-sky-400" />
    </div>
  )
}
