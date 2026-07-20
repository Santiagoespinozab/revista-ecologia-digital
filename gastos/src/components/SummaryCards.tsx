import type { Period } from '../types'
import { formatCurrency } from '../utils/expenses'

interface Props {
  daily: number
  weekly: number
  monthly: number
  active: Period
  onSelect: (period: Period) => void
}

const cards: { key: Period; label: string }[] = [
  { key: 'daily', label: 'Hoy' },
  { key: 'weekly', label: 'Esta semana' },
  { key: 'monthly', label: 'Este mes' },
]

export function SummaryCards({ daily, weekly, monthly, active, onSelect }: Props) {
  const values: Record<Period, number> = { daily, weekly, monthly }
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map(({ key, label }) => {
        const isActive = active === key
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className={`rounded-2xl border p-4 text-left transition ${
              isActive
                ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
            }`}
          >
            <p
              className={`text-xs font-medium uppercase tracking-wide ${
                isActive ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {label}
            </p>
            <p className="mt-1 text-2xl font-semibold">{formatCurrency(values[key])}</p>
          </button>
        )
      })}
    </div>
  )
}
