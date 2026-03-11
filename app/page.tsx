import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Wallet, TrendingUp, PieChart, Target, ArrowRight, CheckCircle } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Wallet className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">Smart Expense Tracker</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Take Control of Your{' '}
            <span className="text-primary">Financial Future</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            Track your income, manage expenses, set budgets, and visualize your spending habits 
            with our intuitive expense tracking platform.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="h-12 px-8">
                Start Tracking Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="h-12 px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="border-t bg-muted/30 py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Everything You Need to Manage Your Money
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Powerful features designed to help you understand and optimize your spending.
            </p>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">Income Tracking</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Record all your income sources and track your earnings over time.
                </p>
              </div>

              <div className="rounded-xl border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">Expense Management</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Categorize expenses and understand where your money goes.
                </p>
              </div>

              <div className="rounded-xl border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">Budget Goals</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Set monthly budgets for each category and stay on track.
                </p>
              </div>

              <div className="rounded-xl border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <PieChart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">Visual Reports</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Beautiful charts and graphs to visualize your financial health.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-center text-3xl font-bold tracking-tight">
                Why Choose Smart Expense Tracker?
              </h2>
              <ul className="mt-12 space-y-4">
                {[
                  'Simple and intuitive interface',
                  'Real-time spending insights',
                  'Customizable expense categories',
                  'Monthly budget tracking with progress bars',
                  'Export reports to CSV or PDF',
                  'Secure and private - your data stays yours',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t bg-primary py-16 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Ready to Take Control?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
              Join thousands of users who are already managing their finances smarter.
            </p>
            <Link href="/register">
              <Button
                size="lg"
                variant="secondary"
                className="mt-8 h-12 px-8"
              >
                Get Started for Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 Smart Expense Tracker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
