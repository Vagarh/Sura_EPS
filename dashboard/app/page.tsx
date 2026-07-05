import { data } from '@/lib/data'
import KPICards from '@/components/KPICards'
import AppointmentStatusChart from '@/components/AppointmentStatusChart'
import MonthlyTrendChart from '@/components/MonthlyTrendChart'
import ReasonBarChart from '@/components/ReasonBarChart'
import CostByTypeChart from '@/components/CostByTypeChart'
import CancellationTable from '@/components/CancellationTable'
import BranchSpecChart from '@/components/BranchSpecChart'

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-1">
          Sistema de Gestión Clínica
        </p>
        <h1 className="text-3xl font-bold text-white">Dashboard Analítico</h1>
        <p className="text-slate-400 text-sm mt-1">
          Datos del período enero – diciembre 2023 · EPS Sura
        </p>
      </div>

      <KPICards kpis={data.kpis} />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <AppointmentStatusChart data={data.status_data} />
        </div>
        <div className="lg:col-span-2">
          <MonthlyTrendChart data={data.month_data} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReasonBarChart data={data.reason_data} />
        <CostByTypeChart data={data.cost_by_type} />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CancellationTable data={data.top3_cancel} />
        <BranchSpecChart specData={data.spec_data} branchData={data.branch_data} />
      </div>

      <footer className="mt-10 text-center text-slate-600 text-xs pb-4">
        EPS Sura · Coordinación de Gestión de Información · 2026
      </footer>
    </main>
  )
}
