'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { defaultCategories, mockBudgets, mockTransactions } from '@/lib/store'
import type { Budget } from '@/lib/types'
import { Plus, Pencil, Target, AlertTriangle, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>(mockBudgets)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [budgetAmount, setBudgetAmount] = useState('')

  const currentMonth = '2026-03'

  // Calculate spending for each category
  const getSpendingByCategory = (categoryName: string) => {
    return mockTransactions
      .filter((t) => t.type === 'expense' && t.category === categoryName && t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + t.amount, 0)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const handleAddBudget = (e: React.FormEvent) => {
    e.preventDefault()
    const newBudget: Budget = {
      id: Date.now().toString(),
      categoryId: selectedCategory,
      amount: parseFloat(budgetAmount),
      month: currentMonth,
    }
    setBudgets([...budgets, newBudget])
    setSelectedCategory('')
    setBudgetAmount('')
    setIsAddOpen(false)
  }

  const handleEditBudget = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingBudget) return

    setBudgets(
      budgets.map((b) =>
        b.id === editingBudget.id
          ? { ...b, amount: parseFloat(budgetAmount) }
          : b
      )
    )
    setEditingBudget(null)
    setBudgetAmount('')
  }

  const openEditDialog = (budget: Budget) => {
    setEditingBudget(budget)
    setBudgetAmount(budget.amount.toString())
  }

  // Get categories without budgets
  const categoriesWithoutBudgets = defaultCategories.filter(
    (cat) => !budgets.some((b) => b.categoryId === cat.id)
  )

  // Calculate totals
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0)
  const totalSpent = budgets.reduce((sum, b) => {
    const category = defaultCategories.find((c) => c.id === b.categoryId)
    return sum + (category ? getSpendingByCategory(category.name) : 0)
  }, 0)

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="mt-1 text-muted-foreground">
            Set monthly spending limits for each category.
          </p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button disabled={categoriesWithoutBudgets.length === 0}>
              <Plus className="mr-2 h-4 w-4" />
              Set Budget
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Set Budget</DialogTitle>
              <DialogDescription>Set a monthly spending limit for a category.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddBudget}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="category">Category</FieldLabel>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categoriesWithoutBudgets.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="amount">Monthly Budget</FieldLabel>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={budgetAmount}
                    onChange={(e) => setBudgetAmount(e.target.value)}
                    required
                  />
                </Field>
              </FieldGroup>
              <div className="mt-6 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Set Budget</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Budget</p>
                <p className="text-2xl font-bold">{formatCurrency(totalBudget)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Spent</p>
                <p className="text-2xl font-bold">{formatCurrency(totalSpent)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Remaining</p>
                <p className="text-2xl font-bold">{formatCurrency(totalBudget - totalSpent)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budgets list */}
      <Card>
        <CardHeader>
          <CardTitle>Budget vs Spending</CardTitle>
          <CardDescription>Track your spending against set budgets for {currentMonth}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {budgets.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                No budgets set yet. Create your first budget to start tracking.
              </div>
            ) : (
              budgets.map((budget) => {
                const category = defaultCategories.find((c) => c.id === budget.categoryId)
                if (!category) return null

                const spent = getSpendingByCategory(category.name)
                const percentage = Math.min((spent / budget.amount) * 100, 100)
                const isOverBudget = spent > budget.amount

                return (
                  <div key={budget.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-lg text-primary-foreground',
                            category.color
                          )}
                        >
                          <Target className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-medium">{category.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(spent)} of {formatCurrency(budget.amount)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'text-sm font-medium',
                            isOverBudget ? 'text-destructive' : 'text-muted-foreground'
                          )}
                        >
                          {percentage.toFixed(0)}%
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEditDialog(budget)}
                        >
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Edit</span>
                        </Button>
                      </div>
                    </div>
                    <Progress
                      value={percentage}
                      className={cn('h-2', isOverBudget && '[&>div]:bg-destructive')}
                    />
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit dialog */}
      <Dialog open={!!editingBudget} onOpenChange={() => setEditingBudget(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Budget</DialogTitle>
            <DialogDescription>Update the monthly budget amount.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditBudget}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="edit-amount">Monthly Budget</FieldLabel>
                <Input
                  id="edit-amount"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(e.target.value)}
                  required
                />
              </Field>
            </FieldGroup>
            <div className="mt-6 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setEditingBudget(null)}>
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
