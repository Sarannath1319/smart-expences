export interface User {
  id: string
  name: string
  email: string
}

export interface Category {
  id: string
  name: string
  color: string
  icon: string
}

export interface Transaction {
  id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  date: string
  notes: string
  source?: string
}

export interface Budget {
  id: string
  categoryId: string
  amount: number
  month: string
}

export interface MonthlyData {
  month: string
  income: number
  expenses: number
}
