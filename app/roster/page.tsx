"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { WrestlerCard } from "@/components/wrestler-card"
import { wrestlers } from "@/lib/wrestlers-data"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function RosterPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [promotionFilter, setPromotionFilter] = useState<string>("all")
  const [tierFilter, setTierFilter] = useState<string>("all")

  const filteredWrestlers = useMemo(() => {
    return wrestlers.filter((wrestler) => {
      const matchesSearch = wrestler.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesPromotion = promotionFilter === "all" || wrestler.promotion === promotionFilter
      const matchesTier = tierFilter === "all" || wrestler.tier === tierFilter

      return matchesSearch && matchesPromotion && matchesTier
    })
  }, [searchQuery, promotionFilter, tierFilter])

  const stats = useMemo(() => {
    return {
      total: wrestlers.length,
      mainEventers: wrestlers.filter((w) => w.tier === "Main Eventer").length,
      midcard: wrestlers.filter((w) => w.tier === "Midcard").length,
      enhancement: wrestlers.filter((w) => w.tier === "Enhancement").length,
    }
  }, [])

  const uniquePromotions = useMemo(() => {
    return Array.from(new Set(wrestlers.map((w) => w.promotion))).sort()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border/40 bg-muted/30">
          <div className="container px-4 py-12 md:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Wrestler Roster</h1>
              <p className="text-lg text-muted-foreground text-balance leading-relaxed">
                Browse our database of {stats.total} wrestlers from WWE, AEW, NJPW, and more. Filter by promotion, tier,
                or search by name.
              </p>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="rounded-lg border border-border bg-card p-4">
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Wrestlers</p>
                </div>
                <div className="rounded-lg border border-[var(--tier-main-eventer)]/20 bg-card p-4">
                  <p className="text-2xl font-bold text-[var(--tier-main-eventer)]">{stats.mainEventers}</p>
                  <p className="text-sm text-muted-foreground">Main Eventers</p>
                </div>
                <div className="rounded-lg border border-[var(--tier-midcard)]/20 bg-card p-4">
                  <p className="text-2xl font-bold text-[var(--tier-midcard)]">{stats.midcard}</p>
                  <p className="text-sm text-muted-foreground">Midcard</p>
                </div>
                <div className="rounded-lg border border-[var(--tier-enhancement)]/20 bg-card p-4">
                  <p className="text-2xl font-bold text-[var(--tier-enhancement)]">{stats.enhancement}</p>
                  <p className="text-sm text-muted-foreground">Enhancement</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="border-b border-border/40 bg-background">
          <div className="container px-4 py-6">
            <div className="mx-auto max-w-5xl">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search wrestlers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Promotion Filter */}
                <Select value={promotionFilter} onValueChange={setPromotionFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Promotion" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Promotions</SelectItem>
                    {uniquePromotions.map((promotion) => (
                      <SelectItem key={promotion} value={promotion}>
                        {promotion}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Tier Filter */}
                <Select value={tierFilter} onValueChange={setTierFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Tier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tiers</SelectItem>
                    <SelectItem value="Main Eventer">Main Eventer</SelectItem>
                    <SelectItem value="Midcard">Midcard</SelectItem>
                    <SelectItem value="Enhancement">Enhancement</SelectItem>
                  </SelectContent>
                </Select>

                {/* Reset Button */}
                {(searchQuery || promotionFilter !== "all" || tierFilter !== "all") && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("")
                      setPromotionFilter("all")
                      setTierFilter("all")
                    }}
                  >
                    Reset
                  </Button>
                )}
              </div>

              {/* Results Count */}
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {filteredWrestlers.length} of {stats.total} wrestlers
              </div>
            </div>
          </div>
        </section>

        {/* Wrestlers Grid */}
        <section className="container px-4 py-12">
          <div className="mx-auto max-w-7xl">
            {filteredWrestlers.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredWrestlers.map((wrestler) => (
                  <WrestlerCard key={wrestler.id} wrestler={wrestler} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No wrestlers found matching your filters.</p>
                <Button
                  variant="outline"
                  className="mt-4 bg-transparent"
                  onClick={() => {
                    setSearchQuery("")
                    setPromotionFilter("all")
                    setTierFilter("all")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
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
