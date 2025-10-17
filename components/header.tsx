"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[var(--raw-primary)] via-[var(--smackdown-primary)] to-[var(--nxt-primary)] flex items-center justify-center">
              <span className="text-xl font-bold text-white">WP</span>
            </div>
            <div>
              <h1 className="text-xl font-bold leading-none tracking-tight">Wrestlers Popularity</h1>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Predictor</p>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium transition-colors hover:text-[var(--raw-primary)]">
            Home
          </Link>
          <Link href="/roster" className="text-sm font-medium transition-colors hover:text-[var(--smackdown-primary)]">
            Roster
          </Link>
          <Link href="/predict" className="text-sm font-medium transition-colors hover:text-[var(--nxt-primary)]">
            Predict
          </Link>
          <Link
            href="/analytics"
            className="text-sm font-medium transition-colors hover:text-[var(--tier-main-eventer)]"
          >
            Analytics
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur">
          <nav className="container flex flex-col gap-4 p-4">
            <Link
              href="/"
              className="text-sm font-medium transition-colors hover:text-[var(--raw-primary)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/roster"
              className="text-sm font-medium transition-colors hover:text-[var(--smackdown-primary)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Roster
            </Link>
            <Link
              href="/predict"
              className="text-sm font-medium transition-colors hover:text-[var(--nxt-primary)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Predict
            </Link>
            <Link
              href="/analytics"
              className="text-sm font-medium transition-colors hover:text-[var(--tier-main-eventer)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Analytics
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
