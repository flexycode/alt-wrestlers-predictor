"use client"

import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { wrestlers } from "@/lib/wrestlers-data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  ScatterChart,
  Scatter,
} from "recharts"
import { Users, Trophy, Star, Award, Target } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function AnalyticsPage() {
  // Calculate tier distribution
  const tierDistribution = [
    {
      name: "Main Eventer",
      value: wrestlers.filter((w) => w.tier === "Main Eventer").length,
      color: "var(--tier-main-eventer)",
    },
    {
      name: "Midcard",
      value: wrestlers.filter((w) => w.tier === "Midcard").length,
      color: "var(--tier-midcard)",
    },
    {
      name: "Enhancement",
      value: wrestlers.filter((w) => w.tier === "Enhancement").length,
      color: "var(--tier-enhancement)",
    },
  ]

  // Calculate promotion distribution
  const promotionDistribution = [
    { name: "WWE", value: wrestlers.filter((w) => w.promotion === "WWE").length },
    { name: "AEW", value: wrestlers.filter((w) => w.promotion === "AEW").length },
    { name: "NJPW", value: wrestlers.filter((w) => w.promotion === "NJPW").length },
    { name: "Impact", value: wrestlers.filter((w) => w.promotion === "Impact").length },
    { name: "ROH", value: wrestlers.filter((w) => w.promotion === "ROH").length },
    { name: "Other", value: wrestlers.filter((w) => w.promotion === "Other").length },
  ].filter((p) => p.value > 0)

  // Average stats by tier
  const avgStatsByTier = [
    {
      tier: "Main Eventer",
      championships: Math.round(
        wrestlers.filter((w) => w.tier === "Main Eventer").reduce((sum, w) => sum + w.stats.championships, 0) /
          wrestlers.filter((w) => w.tier === "Main Eventer").length,
      ),
      matchRating:
        wrestlers.filter((w) => w.tier === "Main Eventer").reduce((sum, w) => sum + w.stats.matchRating, 0) /
        wrestlers.filter((w) => w.tier === "Main Eventer").length,
      yearsActive: Math.round(
        wrestlers.filter((w) => w.tier === "Main Eventer").reduce((sum, w) => sum + w.stats.yearsActive, 0) /
          wrestlers.filter((w) => w.tier === "Main Eventer").length,
      ),
      merchandiseSales: Math.round(
        wrestlers.filter((w) => w.tier === "Main Eventer").reduce((sum, w) => sum + w.stats.merchandiseSales, 0) /
          wrestlers.filter((w) => w.tier === "Main Eventer").length,
      ),
    },
    {
      tier: "Midcard",
      championships: Math.round(
        wrestlers.filter((w) => w.tier === "Midcard").reduce((sum, w) => sum + w.stats.championships, 0) /
          wrestlers.filter((w) => w.tier === "Midcard").length,
      ),
      matchRating:
        wrestlers.filter((w) => w.tier === "Midcard").reduce((sum, w) => sum + w.stats.matchRating, 0) /
        wrestlers.filter((w) => w.tier === "Midcard").length,
      yearsActive: Math.round(
        wrestlers.filter((w) => w.tier === "Midcard").reduce((sum, w) => sum + w.stats.yearsActive, 0) /
          wrestlers.filter((w) => w.tier === "Midcard").length,
      ),
      merchandiseSales: Math.round(
        wrestlers.filter((w) => w.tier === "Midcard").reduce((sum, w) => sum + w.stats.merchandiseSales, 0) /
          wrestlers.filter((w) => w.tier === "Midcard").length,
      ),
    },
    {
      tier: "Enhancement",
      championships: Math.round(
        wrestlers.filter((w) => w.tier === "Enhancement").reduce((sum, w) => sum + w.stats.championships, 0) /
          wrestlers.filter((w) => w.tier === "Enhancement").length,
      ),
      matchRating:
        wrestlers.filter((w) => w.tier === "Enhancement").reduce((sum, w) => sum + w.stats.matchRating, 0) /
        wrestlers.filter((w) => w.tier === "Enhancement").length,
      yearsActive: Math.round(
        wrestlers.filter((w) => w.tier === "Enhancement").reduce((sum, w) => sum + w.stats.yearsActive, 0) /
          wrestlers.filter((w) => w.tier === "Enhancement").length,
      ),
      merchandiseSales: Math.round(
        wrestlers.filter((w) => w.tier === "Enhancement").reduce((sum, w) => sum + w.stats.merchandiseSales, 0) /
          wrestlers.filter((w) => w.tier === "Enhancement").length,
      ),
    },
  ]

  // Scatter plot data: Championships vs Match Rating
  const scatterData = wrestlers.map((w) => ({
    championships: w.stats.championships,
    matchRating: w.stats.matchRating,
    tier: w.tier,
    name: w.name,
  }))

  // Top performers
  const topByChampionships = [...wrestlers].sort((a, b) => b.stats.championships - a.stats.championships).slice(0, 5)
  const topByRating = [...wrestlers].sort((a, b) => b.stats.matchRating - a.stats.matchRating).slice(0, 5)
  const topByFollowers = [...wrestlers].sort((a, b) => b.stats.socialFollowers - a.stats.socialFollowers).slice(0, 5)

  // Key insights
  const avgChampionships = (wrestlers.reduce((sum, w) => sum + w.stats.championships, 0) / wrestlers.length).toFixed(1)
  const avgMatchRating = (wrestlers.reduce((sum, w) => sum + w.stats.matchRating, 0) / wrestlers.length).toFixed(2)
  const avgYearsActive = Math.round(wrestlers.reduce((sum, w) => sum + w.stats.yearsActive, 0) / wrestlers.length)
  const avgMerchandise = Math.round(wrestlers.reduce((sum, w) => sum + w.stats.merchandiseSales, 0) / wrestlers.length)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border/40 bg-muted/30">
          <div className="container px-4 py-12 md:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Analytics Dashboard</h1>
              <p className="text-lg text-muted-foreground text-balance leading-relaxed">
                Deep insights into wrestler performance metrics and what separates Main Eventers from the rest
              </p>
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="container px-4 py-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Wrestlers</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{wrestlers.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Across all promotions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Avg Championships</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{avgChampionships}</div>
                  <p className="text-xs text-muted-foreground mt-1">Per wrestler</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Avg Match Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{avgMatchRating}</div>
                  <p className="text-xs text-muted-foreground mt-1">Out of 5.0</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Avg Experience</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{avgYearsActive}</div>
                  <p className="text-xs text-muted-foreground mt-1">Years active</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 1 */}
            <div className="grid gap-6 lg:grid-cols-2 mb-6">
              {/* Tier Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Tier Distribution</CardTitle>
                  <CardDescription>Breakdown of wrestlers by popularity tier</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={tierDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {tierDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Promotion Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Promotion Distribution</CardTitle>
                  <CardDescription>Wrestlers by promotion</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={promotionDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="var(--raw-primary)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid gap-6 lg:grid-cols-2 mb-6">
              {/* Average Championships by Tier */}
              <Card>
                <CardHeader>
                  <CardTitle>Average Championships by Tier</CardTitle>
                  <CardDescription>Championship wins correlate strongly with tier</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgStatsByTier}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="tier" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="championships" fill="var(--nxt-primary)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Average Match Rating by Tier */}
              <Card>
                <CardHeader>
                  <CardTitle>Average Match Rating by Tier</CardTitle>
                  <CardDescription>Match quality is a key differentiator</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={avgStatsByTier}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="tier" />
                      <YAxis domain={[0, 5]} />
                      <Tooltip />
                      <Bar dataKey="matchRating" fill="var(--smackdown-primary)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Championships vs Match Rating Scatter */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Championships vs Match Rating</CardTitle>
                <CardDescription>Relationship between championship success and match quality</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="championships" name="Championships" />
                    <YAxis type="number" dataKey="matchRating" name="Match Rating" domain={[0, 5]} />
                    <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                    <Legend />
                    <Scatter
                      name="Main Eventer"
                      data={scatterData.filter((d) => d.tier === "Main Eventer")}
                      fill="var(--tier-main-eventer)"
                    />
                    <Scatter
                      name="Midcard"
                      data={scatterData.filter((d) => d.tier === "Midcard")}
                      fill="var(--tier-midcard)"
                    />
                    <Scatter
                      name="Enhancement"
                      data={scatterData.filter((d) => d.tier === "Enhancement")}
                      fill="var(--tier-enhancement)"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Performers */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Top by Championships */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-[var(--nxt-primary)]" />
                    Most Championships
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topByChampionships.map((wrestler, index) => (
                      <div key={wrestler.id} className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{wrestler.name}</p>
                          <p className="text-sm text-muted-foreground">{wrestler.stats.championships} titles</p>
                        </div>
                        <Badge className="bg-[var(--tier-main-eventer)] text-black text-xs">{wrestler.tier}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top by Match Rating */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-[var(--smackdown-primary)]" />
                    Highest Match Ratings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topByRating.map((wrestler, index) => (
                      <div key={wrestler.id} className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{wrestler.name}</p>
                          <p className="text-sm text-muted-foreground">{wrestler.stats.matchRating.toFixed(1)} / 5.0</p>
                        </div>
                        <Badge className="bg-[var(--tier-main-eventer)] text-black text-xs">{wrestler.tier}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top by Social Followers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-[var(--raw-primary)]" />
                    Most Social Followers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topByFollowers.map((wrestler, index) => (
                      <div key={wrestler.id} className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{wrestler.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(wrestler.stats.socialFollowers / 1000000).toFixed(1)}M
                          </p>
                        </div>
                        <Badge className="bg-[var(--tier-main-eventer)] text-black text-xs">{wrestler.tier}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Key Insights */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Key Insights
                </CardTitle>
                <CardDescription>What the data tells us about wrestler success</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Championship Success</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Main Eventers average {avgStatsByTier[0].championships} championships compared to{" "}
                      {avgStatsByTier[1].championships} for Midcard and {avgStatsByTier[2].championships} for
                      Enhancement talent. Championship history is a strong predictor of tier placement.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Match Quality Matters</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The average match rating for Main Eventers is {avgStatsByTier[0].matchRating.toFixed(1)}, showing
                      that consistent high-quality performances are essential for reaching the top tier.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Experience Counts</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Main Eventers average {avgStatsByTier[0].yearsActive} years of experience, demonstrating that time
                      in the industry contributes significantly to reaching main event status.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Merchandise Sales</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Top-tier wrestlers average {avgStatsByTier[0].merchandiseSales}% merchandise sales compared to{" "}
                      {avgStatsByTier[2].merchandiseSales}% for Enhancement talent, showing strong fan connection drives
                      commercial success.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>Wrestlers Popularity Predictor - Powered by Artificial Ledger Technology</p>
            <p className="mt-2">Analytics based on {wrestlers.length} wrestlers across multiple promotions</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
