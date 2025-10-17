import { Crown, Medal, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface TierBadgeProps {
  tier: string
  className?: string
  showIcon?: boolean
}

export function TierBadge({ tier, className, showIcon = true }: TierBadgeProps) {
  const getTierStyles = (tier: string) => {
    const tierLower = tier.toLowerCase()

    if (tierLower === "main eventer" || tierLower === "main-eventer") {
      return {
        className: "bg-[var(--tier-main-eventer)] text-black border-[var(--tier-main-eventer)]",
        icon: Crown,
      }
    }
    if (tierLower === "midcard") {
      return {
        className: "bg-[var(--tier-midcard)] text-white border-[var(--tier-midcard)]",
        icon: Medal,
      }
    }
    if (tierLower === "enhancement") {
      return {
        className: "bg-[var(--tier-enhancement)] text-white border-[var(--tier-enhancement)]",
        icon: Star,
      }
    }

    return {
      className: "bg-muted text-muted-foreground border-border",
      icon: Star,
    }
  }

  const { className: tierClassName, icon: Icon } = getTierStyles(tier)

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider",
        tierClassName,
        className,
      )}
    >
      {showIcon && <Icon className="h-3 w-3" />}
      {tier}
    </span>
  )
}
