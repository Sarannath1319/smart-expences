import type { User, Category, Transaction, Budget } from './types'

// Mock data store - in production this would connect to a database

export const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
}

export const defaultCategories: Category[] = [
  { id: '1', name: 'Food', color: 'bg-chart-1', icon: 'utensils' },
  { id: '2', name: 'Travel', color: 'bg-chart-2', icon: 'plane' },
  { id: '3', name: 'Shopping', color: 'bg-chart-3', icon: 'shopping-bag' },
  { id: '4', name: 'Bills', color: 'bg-chart-4', icon: 'file-text' },
  { id: '5', name: 'Entertainment', color: 'bg-chart-5', icon: 'tv' },
  { id: '6', name: 'Health', color: 'bg-primary', icon: 'heart' },
]

export const mockTransactions: Transaction[] = [
  { id: '1', type: 'income', amount: 5000, category: 'Salary', date: '2026-03-01', notes: 'Monthly salary', source: 'Company Inc.' },
  { id: '2', type: 'income', amount: 500, category: 'Freelance', date: '2026-03-05', notes: 'Website project', source: 'Client A' },
  { id: '3', type: 'expense', amount: 150, category: 'Food', date: '2026-03-02', notes: 'Grocery shopping' },
  { id: '4', type: 'expense', amount: 80, category: 'Travel', date: '2026-03-03', notes: 'Uber rides' },
  { id: '5', type: 'expense', amount: 200, category: 'Shopping', date: '2026-03-04', notes: 'New shoes' },
  { id: '6', type: 'expense', amount: 120, category: 'Bills', date: '2026-03-05', notes: 'Electric bill' },
  { id: '7', type: 'expense', amount: 50, category: 'Entertainment', date: '2026-03-06', notes: 'Movie tickets' },
  { id: '8', type: 'expense', amount: 75, category: 'Health', date: '2026-03-07', notes: 'Gym membership' },
  { id: '9', type: 'income', amount: 200, category: 'Investment', date: '2026-03-08', notes: 'Dividend payment', source: 'Stock portfolio' },
  { id: '10', type: 'expense', amount: 300, category: 'Shopping', date: '2026-03-09', notes: 'Electronics' },
  { id: '11', type: 'expense', amount: 45, category: 'Food', date: '2026-03-10', notes: 'Restaurant dinner' },
  { id: '12', type: 'expense', amount: 60, category: 'Entertainment', date: '2026-03-11', notes: 'Streaming subscriptions' },
]

export const mockBudgets: Budget[] = [
  { id: '1', categoryId: '1', amount: 400, month: '2026-03' },
  { id: '2', categoryId: '2', amount: 200, month: '2026-03' },
  { id: '3', categoryId: '3', amount: 500, month: '2026-03' },
  { id: '4', categoryId: '4', amount: 300, month: '2026-03' },
  { id: '5', categoryId: '5', amount: 150, month: '2026-03' },
  { id: '6', categoryId: '6', amount: 100, month: '2026-03' },
]

export const monthlyData = [
  { month: 'Oct', income: 4800, expenses: 3200 },
  { month: 'Nov', income: 5200, expenses: 3800 },
  { month: 'Dec', income: 6500, expenses: 4500 },
  { month: 'Jan', income: 5000, expenses: 3600 },
  { month: 'Feb', income: 5300, expenses: 3400 },
  { month: 'Mar', income: 5700, expenses: 1080 },
]

export function calculateTotals(transactions: Transaction[]) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
  
  return {
    income,
    expenses,
    balance: income - expenses,
  }
}

export function getExpensesByCategory(transactions: Transaction[]) {
  const expenses = transactions.filter((t) => t.type === 'expense')
  const categoryMap = new Map<string, number>()
  
  expenses.forEach((t) => {
    const current = categoryMap.get(t.category) || 0
    categoryMap.set(t.category, current + t.amount)
  })
  
  return Array.from(categoryMap.entries()).map(([name, value]) => ({
    name,
    value,
  }))
}
