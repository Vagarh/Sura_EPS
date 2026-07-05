'use client'

interface CancelItem {
  patient: string
  pct: number
  total: number
  cancelled: number
}

export default function CancellationTable({ data }: { data: CancelItem[] }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <h2 className="text-sm font-semibold text-slate-300 mb-1">Top 3 pacientes por tasa de cancelación</h2>
      <p className="text-xs text-slate-500 mb-4">Solo pacientes con ≥ 2 citas registradas</p>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 border-b border-slate-800">
            <th className="pb-2 font-medium">Paciente</th>
            <th className="pb-2 font-medium text-right">Canceladas</th>
            <th className="pb-2 font-medium text-right">Total</th>
            <th className="pb-2 font-medium text-right">%</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b border-slate-800/60 last:border-0">
              <td className="py-3 text-slate-200">{row.patient}</td>
              <td className="py-3 text-right text-rose-400">{row.cancelled}</td>
              <td className="py-3 text-right text-slate-400">{row.total}</td>
              <td className="py-3 text-right">
                <span className="inline-flex items-center justify-center rounded-full bg-rose-500/15 text-rose-400 text-xs px-2 py-0.5 font-semibold">
                  {row.pct}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 pt-3 border-t border-slate-800">
        <p className="text-xs text-slate-500">
          Una alta tasa de cancelación puede indicar barreras de acceso o problemas de comunicación.
          Pacientes con 100% sugieren registros de prueba o casos especiales a revisar.
        </p>
      </div>
    </div>
  )
}
