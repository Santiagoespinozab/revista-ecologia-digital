export type Period = 'daily' | 'weekly' | 'monthly'

export interface Expense {
  id: string
  description: string
  amount: number
  category: string
  date: string // ISO date string: YYYY-MM-DD
}

export const CATEGORIES = [
  'Comida',
  'Transporte',
  'Hogar',
  'Ocio',
  'Salud',
  'Compras',
  'Servicios',
  'Otros',
] as const

export type Category = (typeof CATEGORIES)[number]
