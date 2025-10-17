import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Wrestler } from "@/lib/wrestlers-data"
import { Trophy, Calendar, Star, Users, TrendingUp } from "lucide-react"

interface WrestlerCardProps {
  wrestler: Wrestler
}

export function WrestlerCard({ wrestler }: WrestlerCardProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Main Eventer":
        return "bg-[var(--tier-main-eventer)] text-black"
      case "Midcard":
        return "bg-[var(--tier-midcard)] text-black"
      case "Enhancement":
        return "bg-[var(--tier-enhancement)] text-white"
      default:
        return "bg-muted text-foreground"
    }
  }

  const getPromotionColor = (promotion: string) => {
    switch (promotion) {
      case "WWE":
        return "border-[var(--raw-primary)]"
      case "AEW":
        return "border-[var(--smackdown-primary)]"
      case "NJPW":
        return "border-[var(--nxt-primary)]"
      default:
        return "border-border"
    }
  }

  return (
    <Card className={`group overflow-hidden transition-all hover:shadow-lg ${getPromotionColor(wrestler.promotion)}`}>
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={wrestler.image || "/placeholder.svg"}
          alt={wrestler.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <Badge variant="secondary" className="font-bold">
            {wrestler.promotion}
          </Badge>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-xl font-bold text-white mb-1">{wrestler.name}</h3>
          <Badge className={getTierColor(wrestler.tier)}>{wrestler.tier}</Badge>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Years Active</p>
              <p className="font-semibold">{wrestler.stats.yearsActive}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Championships</p>
              <p className="font-semibold">{wrestler.stats.championships}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Match Rating</p>
              <p className="font-semibold">{wrestler.stats.matchRating.toFixed(1)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Followers</p>
              <p className="font-semibold">{(wrestler.stats.socialFollowers / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-border">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Merchandise Sales</p>
            <div className="mt-1 h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[var(--raw-primary)] to-[var(--nxt-primary)]"
                style={{ width: `${wrestler.stats.merchandiseSales}%` }}
              />
            </div>
          </div>
          <span className="text-sm font-semibold">{wrestler.stats.merchandiseSales}%</span>
        </div>
      </CardContent>
    </Card>
  )
}
