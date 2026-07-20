import { useMemo, useState } from 'react'
import { ExpenseForm } from './components/ExpenseForm'
import { ExpenseList } from './components/ExpenseList'
import { SummaryCards } from './components/SummaryCards'
import { CategoryChart } from './components/CategoryChart'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { Expense, Period } from './types'
import { filterByPeriod, periodLabel, total } from './utils/expenses'

const STORAGE_KEY = 'gastos:expenses'

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export default function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>(STORAGE_KEY, [])
  const [period, setPeriod] = useState<Period>('daily')

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setExpenses((prev) => [...prev, { ...expense, id: createId() }])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }

  const totals = useMemo(
    () => ({
      daily: total(filterByPeriod(expenses, 'daily')),
      weekly: total(filterByPeriod(expenses, 'weekly')),
      monthly: total(filterByPeriod(expenses, 'monthly')),
    }),
    [expenses],
  )

  const visible = useMemo(() => filterByPeriod(expenses, period), [expenses, period])

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Mis gastos</h1>
          <p className="mt-1 text-sm text-slate-500">
            Registra tus gastos diarios, semanales y mensuales. Todo se guarda en tu
            navegador.
          </p>
        </header>

        <div className="mb-6">
          <SummaryCards
            daily={totals.daily}
            weekly={totals.weekly}
            monthly={totals.monthly}
            active={period}
            onSelect={setPeriod}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <ExpenseForm onAdd={addExpense} />
          </div>

          <div className="space-y-4 lg:col-span-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                {period === 'daily'
                  ? 'Gastos de hoy'
                  : period === 'weekly'
                    ? 'Gastos de la semana'
                    : 'Gastos del mes'}
              </h2>
              <span className="text-xs capitalize text-slate-400">{periodLabel(period)}</span>
            </div>
            <ExpenseList expenses={visible} onDelete={deleteExpense} />
            <CategoryChart expenses={visible} />
          </div>
        </div>
      </div>
    </div>
  )
}
