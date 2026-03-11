'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/dashboard/stat-card'
import { TransactionForm } from '@/components/dashboard/transaction-form'
import { mockTransactions, defaultCategories } from '@/lib/store'
import type { Transaction } from '@/lib/types'
import { TrendingDown, DollarSign, Calendar } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trash2 } from 'lucide-react'

export default function ExpensesPage() {
  const [expenseTransactions, setExpenseTransactions] = useState<Transaction[]>(
    mockTransactions.filter((t) => t.type === 'expense')
  )

  const categoryNames = defaultCategories.map((c) => c.name)
  const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0)
  const averageExpense = totalExpenses / (expenseTransactions.length || 1)
  const thisMonthExpenses = expenseTransactions
    .filter((t) => t.date.startsWith('2026-03'))
    .reduce((sum, t) => sum + t.amount, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const handleAddExpense = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    }
    setExpenseTransactions([newTransaction, ...expenseTransactions])
  }

  const handleDeleteExpense = (id: string) => {
    setExpenseTransactions(expenseTransactions.filter((t) => t.id !== id))
  }

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
          <p className="mt-1 text-muted-foreground">
            Track and categorize all your spending.
          </p>
        </div>
        <TransactionForm
          type="expense"
          categories={categoryNames}
          onSubmit={handleAddExpense}
        />
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses)}
          icon={TrendingDown}
          variant="destructive"
        />
        <StatCard
          title="This Month"
          value={formatCurrency(thisMonthExpenses)}
          icon={Calendar}
          variant="default"
        />
        <StatCard
          title="Average Expense"
          value={formatCurrency(averageExpense)}
          icon={DollarSign}
          variant="default"
        />
      </div>

      {/* Expenses table */}
      <Card>
        <CardHeader>
          <CardTitle>Expense History</CardTitle>
          <CardDescription>All your recorded expenses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Date</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenseTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                      No expenses recorded yet. Add your first expense.
                    </TableCell>
                  </TableRow>
                ) : (
                  expenseTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{formatDate(transaction.date)}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{transaction.category}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate text-muted-foreground">
                        {transaction.notes}
                      </TableCell>
                      <TableCell className="text-right font-semibold text-destructive">
                        -{formatCurrency(transaction.amount)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDeleteExpense(transaction.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
