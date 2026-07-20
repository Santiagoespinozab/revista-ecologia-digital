import type { Expense } from '../types'
import { formatCurrency } from '../utils/expenses'

interface Props {
  expenses: Expense[]
  onDelete: (id: string) => void
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
  })
}

export function ExpenseList({ expenses, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="text-sm text-slate-500">No hay gastos en este periodo.</p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {expenses.map((e) => (
        <li key={e.id} className="flex items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-800">{e.description}</p>
            <p className="text-xs text-slate-500">
              {e.category} · {formatDate(e.date)}
            </p>
          </div>
          <span className="shrink-0 text-sm font-semibold text-slate-900">
            {formatCurrency(e.amount)}
          </span>
          <button
            type="button"
            aria-label="Eliminar gasto"
            onClick={() => onDelete(e.id)}
            className="shrink-0 rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path
                fillRule="evenodd"
                d="M8.75 1a1 1 0 0 0-.96.73L7.42 3H4a.75.75 0 0 0 0 1.5h.28l.55 10.44A2 2 0 0 0 6.82 17h6.36a2 2 0 0 0 1.99-2.06L15.72 4.5H16A.75.75 0 0 0 16 3h-3.42l-.37-1.27A1 1 0 0 0 11.25 1h-2.5ZM9 7.75a.75.75 0 0 0-1.5 0v5a.75.75 0 0 0 1.5 0v-5Zm3.5 0a.75.75 0 0 0-1.5 0v5a.75.75 0 0 0 1.5 0v-5Z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  )
}
