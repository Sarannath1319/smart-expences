'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/dashboard/stat-card'
import { TransactionForm } from '@/components/dashboard/transaction-form'
import { mockTransactions } from '@/lib/store'
import type { Transaction } from '@/lib/types'
import { TrendingUp, DollarSign, Calendar } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'

export default function IncomePage() {
  const [incomeTransactions, setIncomeTransactions] = useState<Transaction[]>(
    mockTransactions.filter((t) => t.type === 'income')
  )

  const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0)
  const averageIncome = totalIncome / (incomeTransactions.length || 1)
  const thisMonthIncome = incomeTransactions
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

  const handleAddIncome = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    }
    setIncomeTransactions([newTransaction, ...incomeTransactions])
  }

  const handleDeleteIncome = (id: string) => {
    setIncomeTransactions(incomeTransactions.filter((t) => t.id !== id))
  }

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Income</h1>
          <p className="mt-1 text-muted-foreground">
            Manage and track all your income sources.
          </p>
        </div>
        <TransactionForm
          type="income"
          categories={[]}
          onSubmit={handleAddIncome}
        />
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Income"
          value={formatCurrency(totalIncome)}
          icon={TrendingUp}
          variant="success"
        />
        <StatCard
          title="This Month"
          value={formatCurrency(thisMonthIncome)}
          icon={Calendar}
          variant="default"
        />
        <StatCard
          title="Average Income"
          value={formatCurrency(averageIncome)}
          icon={DollarSign}
          variant="default"
        />
      </div>

      {/* Income table */}
      <Card>
        <CardHeader>
          <CardTitle>Income History</CardTitle>
          <CardDescription>All your recorded income transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Date</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incomeTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                      No income recorded yet. Add your first income entry.
                    </TableCell>
                  </TableRow>
                ) : (
                  incomeTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{formatDate(transaction.date)}</TableCell>
                      <TableCell>{transaction.source || transaction.category}</TableCell>
                      <TableCell className="max-w-[200px] truncate text-muted-foreground">
                        {transaction.notes}
                      </TableCell>
                      <TableCell className="text-right font-semibold text-success">
                        +{formatCurrency(transaction.amount)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDeleteIncome(transaction.id)}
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
