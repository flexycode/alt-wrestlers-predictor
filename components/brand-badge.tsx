import { cn } from "@/lib/utils"

interface BrandBadgeProps {
  brand: string
  className?: string
}

export function BrandBadge({ brand, className }: BrandBadgeProps) {
  const getBrandStyles = (brand: string) => {
    const brandLower = brand.toLowerCase()

    if (brandLower === "raw") {
      return "bg-[var(--raw-primary)] text-white border-[var(--raw-accent)]"
    }
    if (brandLower === "smackdown") {
      return "bg-[var(--smackdown-primary)] text-white border-[var(--smackdown-accent)]"
    }
    if (brandLower === "nxt") {
      return "bg-[var(--nxt-primary)] text-black border-[var(--nxt-accent)]"
    }

    // Other brands (AEW, NJPW, etc.)
    return "bg-muted text-muted-foreground border-border"
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider",
        getBrandStyles(brand),
        className,
      )}
    >
      {brand}
    </span>
  )
}
