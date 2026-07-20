import type { Expense, Period } from '../types'

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount)
}

export function todayISO(): string {
  const d = new Date()
  return toISODate(d)
}

export function toISODate(d: Date): string {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseISO(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// Monday as start of week
function startOfWeek(d: Date): Date {
  const date = new Date(d)
  const day = (date.getDay() + 6) % 7
  date.setDate(date.getDate() - day)
  date.setHours(0, 0, 0, 0)
  return date
}

export function isInPeriod(expenseDate: string, period: Period, ref: Date = new Date()): boolean {
  const d = parseISO(expenseDate)
  switch (period) {
    case 'daily':
      return toISODate(d) === toISODate(ref)
    case 'weekly': {
      const start = startOfWeek(ref)
      const end = new Date(start)
      end.setDate(start.getDate() + 7)
      return d >= start && d < end
    }
    case 'monthly':
      return d.getFullYear() === ref.getFullYear() && d.getMonth() === ref.getMonth()
  }
}

export function filterByPeriod(expenses: Expense[], period: Period): Expense[] {
  return expenses
    .filter((e) => isInPeriod(e.date, period))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export function total(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0)
}

export function totalsByCategory(expenses: Expense[]): { category: string; total: number }[] {
  const map = new Map<string, number>()
  for (const e of expenses) {
    map.set(e.category, (map.get(e.category) ?? 0) + e.amount)
  }
  return Array.from(map, ([category, t]) => ({ category, total: t })).sort(
    (a, b) => b.total - a.total,
  )
}

export function periodLabel(period: Period): string {
  const now = new Date()
  switch (period) {
    case 'daily':
      return now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
    case 'weekly': {
      const start = startOfWeek(now)
      const end = new Date(start)
      end.setDate(start.getDate() + 6)
      const fmt = (d: Date) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
      return `${fmt(start)} - ${fmt(end)}`
    }
    case 'monthly':
      return now.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
  }
}
