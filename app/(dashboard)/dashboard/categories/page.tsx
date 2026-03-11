'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import { defaultCategories } from '@/lib/store'
import type { Category } from '@/lib/types'
import {
  Plus,
  Pencil,
  Trash2,
  Utensils,
  Plane,
  ShoppingBag,
  FileText,
  Tv,
  Heart,
  Car,
  Home,
  GraduationCap,
  Gift,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const iconOptions = [
  { value: 'utensils', label: 'Food', icon: Utensils },
  { value: 'plane', label: 'Travel', icon: Plane },
  { value: 'shopping-bag', label: 'Shopping', icon: ShoppingBag },
  { value: 'file-text', label: 'Bills', icon: FileText },
  { value: 'tv', label: 'Entertainment', icon: Tv },
  { value: 'heart', label: 'Health', icon: Heart },
  { value: 'car', label: 'Transport', icon: Car },
  { value: 'home', label: 'Housing', icon: Home },
  { value: 'graduation-cap', label: 'Education', icon: GraduationCap },
  { value: 'gift', label: 'Gifts', icon: Gift },
]

const colorOptions = [
  { value: 'bg-chart-1', label: 'Green', class: 'bg-chart-1' },
  { value: 'bg-chart-2', label: 'Blue', class: 'bg-chart-2' },
  { value: 'bg-chart-3', label: 'Orange', class: 'bg-chart-3' },
  { value: 'bg-chart-4', label: 'Pink', class: 'bg-chart-4' },
  { value: 'bg-chart-5', label: 'Teal', class: 'bg-chart-5' },
  { value: 'bg-primary', label: 'Primary', class: 'bg-primary' },
]

function getIconComponent(iconName: string) {
  const iconOption = iconOptions.find((opt) => opt.value === iconName)
  return iconOption?.icon || FileText
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(defaultCategories)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState('bg-chart-1')
  const [newIcon, setNewIcon] = useState('utensils')

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault()
    const newCategory: Category = {
      id: Date.now().toString(),
      name: newName,
      color: newColor,
      icon: newIcon,
    }
    setCategories([...categories, newCategory])
    setNewName('')
    setNewColor('bg-chart-1')
    setNewIcon('utensils')
    setIsAddOpen(false)
  }

  const handleEditCategory = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCategory) return

    setCategories(
      categories.map((cat) =>
        cat.id === editingCategory.id
          ? { ...cat, name: newName, color: newColor, icon: newIcon }
          : cat
      )
    )
    setEditingCategory(null)
    setNewName('')
    setNewColor('bg-chart-1')
    setNewIcon('utensils')
  }

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id))
  }

  const openEditDialog = (category: Category) => {
    setEditingCategory(category)
    setNewName(category.name)
    setNewColor(category.color)
    setNewIcon(category.icon)
  }

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="mt-1 text-muted-foreground">
            Manage expense categories to organize your spending.
          </p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Category</DialogTitle>
              <DialogDescription>Create a new expense category.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddCategory}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    placeholder="Category name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="icon">Icon</FieldLabel>
                  <Select value={newIcon} onValueChange={setNewIcon}>
                    <SelectTrigger id="icon">
                      <SelectValue placeholder="Select icon" />
                    </SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center gap-2">
                            <option.icon className="h-4 w-4" />
                            {option.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel>Color</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setNewColor(option.value)}
                        className={cn(
                          'h-8 w-8 rounded-full transition-all',
                          option.class,
                          newColor === option.value
                            ? 'ring-2 ring-ring ring-offset-2'
                            : 'opacity-60 hover:opacity-100'
                        )}
                        aria-label={option.label}
                      />
                    ))}
                  </div>
                </Field>
              </FieldGroup>
              <div className="mt-6 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Category</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Categories grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const IconComponent = getIconComponent(category.icon)
          return (
            <Card key={category.id}>
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-xl text-primary-foreground',
                      category.color
                    )}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">Expense category</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => openEditDialog(category)}
                  >
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDeleteCategory(category.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editingCategory} onOpenChange={() => setEditingCategory(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>Update the category details.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditCategory}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="edit-name">Name</FieldLabel>
                <Input
                  id="edit-name"
                  placeholder="Category name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="edit-icon">Icon</FieldLabel>
                <Select value={newIcon} onValueChange={setNewIcon}>
                  <SelectTrigger id="edit-icon">
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <option.icon className="h-4 w-4" />
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Color</FieldLabel>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setNewColor(option.value)}
                      className={cn(
                        'h-8 w-8 rounded-full transition-all',
                        option.class,
                        newColor === option.value
                          ? 'ring-2 ring-ring ring-offset-2'
                          : 'opacity-60 hover:opacity-100'
                      )}
                      aria-label={option.label}
                    />
                  ))}
                </div>
              </Field>
            </FieldGroup>
            <div className="mt-6 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setEditingCategory(null)}>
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
