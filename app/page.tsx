import Link from "next/link"
import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-background via-muted/30 to-background">
          <div className="container relative px-4 py-24 md:py-32">
            <div className="mx-auto max-w-3xl text-center animate-entrance">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm">
                <Zap className="h-4 w-4 text-[var(--nxt-primary)]" />
                <span className="text-muted-foreground">Powered by Artificial Ledger Technology</span>
              </div>

              <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-balance">
                Wrestlers Popularity
                <span className="block bg-gradient-to-r from-[var(--raw-primary)] via-[var(--smackdown-primary)] to-[var(--nxt-primary)] bg-clip-text text-transparent">
                  Predictor
                </span>
              </h1>

              <p className="mb-8 text-lg text-muted-foreground text-balance leading-relaxed">
                Predict wrestler popularity tiers using advanced artificial ledger technology. Analyze career statistics
                from WWE, AEW, NJPW, and more to discover what makes a Main Eventer.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="bg-[var(--raw-primary)] hover:bg-[var(--raw-accent)] text-white">
                  <Link href="/predict">
                    Start Predicting
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/roster">View Roster</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container px-4 py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Powerful Analytics Features</h2>
              <p className="text-lg text-muted-foreground text-balance">
                Everything you need to analyze and predict wrestler success
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-[var(--raw-primary)]/20 hover:border-[var(--raw-primary)]/40 transition-colors">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--raw-primary)]/10">
                    <Users className="h-6 w-6 text-[var(--raw-primary)]" />
                  </div>
                  <CardTitle>Wrestler Database</CardTitle>
                  <CardDescription>
                    Browse hundreds of wrestlers from WWE, AEW, NJPW, and other promotions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="ghost" className="w-full justify-start text-[var(--raw-primary)]">
                    <Link href="/roster">
                      Explore Roster
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-[var(--smackdown-primary)]/20 hover:border-[var(--smackdown-primary)]/40 transition-colors">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--smackdown-primary)]/10">
                    <Zap className="h-6 w-6 text-[var(--smackdown-primary)]" />
                  </div>
                  <CardTitle>ML Predictions</CardTitle>
                  <CardDescription>
                    Real-time popularity predictions using trained machine learning models
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="ghost" className="w-full justify-start text-[var(--smackdown-primary)]">
                    <Link href="/predict">
                      Try Predictor
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-[var(--nxt-primary)]/20 hover:border-[var(--nxt-primary)]/40 transition-colors">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--nxt-primary)]/10">
                    <TrendingUp className="h-6 w-6 text-[var(--nxt-primary)]" />
                  </div>
                  <CardTitle>Analytics Dashboard</CardTitle>
                  <CardDescription>
                    Deep insights into what makes a Main Eventer vs Midcard vs Enhancement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="ghost" className="w-full justify-start text-[var(--nxt-primary)]">
                    <Link href="/analytics">
                      View Analytics
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Brand Themes Section */}
        <section className="border-t border-border/40 bg-muted/30">
          <div className="container px-4 py-16 md:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Multi-Brand Coverage</h2>
                <p className="text-lg text-muted-foreground text-balance">
                  Analyze wrestlers across all major promotions
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="group relative overflow-hidden rounded-lg border border-[var(--raw-primary)]/20 bg-card p-6 hover:border-[var(--raw-primary)]/40 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--raw-primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <h3 className="mb-2 text-2xl font-bold text-[var(--raw-primary)]">RAW</h3>
                    <p className="text-sm text-muted-foreground">Bold, aggressive styling with red and black theme</p>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-lg border border-[var(--smackdown-primary)]/20 bg-card p-6 hover:border-[var(--smackdown-primary)]/40 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--smackdown-primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <h3 className="mb-2 text-2xl font-bold text-[var(--smackdown-primary)]">SmackDown</h3>
                    <p className="text-sm text-muted-foreground">Sleek, modern design with blue and white theme</p>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-lg border border-[var(--nxt-primary)]/20 bg-card p-6 hover:border-[var(--nxt-primary)]/40 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--nxt-primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <h3 className="mb-2 text-2xl font-bold text-[var(--nxt-primary)]">NXT</h3>
                    <p className="text-sm text-muted-foreground">Edgy, developmental brand with gold and black theme</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>Wrestlers Popularity Predictor - Powered by Artificial Ledger Technology</p>
            <p className="mt-2">Data from WWE, AEW, NJPW, and other major promotions</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
