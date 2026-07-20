import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency, totalsByCategory } from '../utils/expenses'
import type { Expense } from '../types'

interface Props {
  expenses: Expense[]
}

const COLORS = [
  '#0f172a',
  '#334155',
  '#475569',
  '#64748b',
  '#0ea5e9',
  '#14b8a6',
  '#f59e0b',
  '#ef4444',
]

export function CategoryChart({ expenses }: Props) {
  const data = totalsByCategory(expenses)

  if (data.length === 0) {
    return null
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Gastos por categoría
      </h2>
      <ResponsiveContainer width="100%" height={Math.max(160, data.length * 44)}>
        <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="category"
            width={90}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: '#475569' }}
          />
          <Tooltip
            cursor={{ fill: '#f1f5f9' }}
            formatter={(value) => [formatCurrency(Number(value)), 'Total']}
          />
          <Bar dataKey="total" radius={[0, 6, 6, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
