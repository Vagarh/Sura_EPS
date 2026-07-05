import rawData from './data.json'

export const data = rawData

export type KPIs = typeof rawData.kpis
export type StatusItem = { status: string; count: number }
export type MonthItem  = { month: string; citas: number }
export type ReasonItem = { reason: string; count: number }
export type CostItem   = { type: string; avg_cost: number }
export type CancelItem = { patient: string; pct: number; total: number; cancelled: number }
export type SpecItem   = { spec: string; count: number }
export type BranchItem = { branch: string; count: number }
