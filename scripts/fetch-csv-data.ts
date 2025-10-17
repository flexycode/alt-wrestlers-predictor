// Script to fetch and process wrestler data from CSV files
const WWE_CSV_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/wwe_rosters-9WfVL8HFzqtKCQCnRzozWpA7ag4yww.csv"
const OTHER_CSV_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/other_brand_rosters-aNB2fZ69a7IHiOucVfiRTGf9IyRpUH.csv"

interface WrestlerCSVRow {
  wrestler_id: number
  wrestler_name: string
  brand: string
  debut_year: number
  years_active: number
  total_matches: number
  world_title_reigns: number
  secondary_title_reigns: number
  tag_title_reigns: number
  total_title_reigns: number
  current_champion: number
  avg_matches_per_month?: number
  career_win_percentage?: number
  win_rate?: number
  finisher_popularity?: number
  social_media_followers_millions: number
  main_evented_ppv: number
  age: number
  weight_class: string
  popularity_tier: string
}

function parseCSV(csvText: string): WrestlerCSVRow[] {
  const lines = csvText.trim().split("\n")
  const headers = lines[0].split(",")

  return lines.slice(1).map((line) => {
    const values = line.split(",")
    const row: any = {}

    headers.forEach((header, index) => {
      const value = values[index]?.trim()

      // Convert numeric fields
      if (
        header.includes("_id") ||
        header.includes("year") ||
        header.includes("_active") ||
        header.includes("matches") ||
        header.includes("reigns") ||
        header.includes("champion") ||
        header.includes("percentage") ||
        header.includes("millions") ||
        header.includes("ppv") ||
        header.includes("age") ||
        header.includes("rate") ||
        header.includes("popularity")
      ) {
        row[header] = Number.parseFloat(value) || 0
      } else {
        row[header] = value
      }
    })

    return row as WrestlerCSVRow
  })
}

function mapPromotionName(brand: string): string {
  const brandUpper = brand.toUpperCase()
  if (brandUpper.includes("WWE") || brandUpper === "RAW" || brandUpper === "SMACKDOWN" || brandUpper === "NXT") {
    return "WWE"
  }
  if (brandUpper === "AEW") return "AEW"
  if (brandUpper === "NJPW") return "NJPW"
  if (brandUpper === "IMPACT" || brandUpper === "TNA") return "Impact"
  if (brandUpper === "ROH") return "ROH"
  return "Other"
}

function calculateMatchRating(wrestler: WrestlerCSVRow): number {
  // Calculate match rating based on various factors
  const titleFactor = Math.min(wrestler.total_title_reigns * 0.2, 2)
  const experienceFactor = Math.min(wrestler.years_active * 0.05, 1)
  const ppvFactor = Math.min(wrestler.main_evented_ppv * 0.02, 1.5)
  const winRate = wrestler.win_rate || (wrestler.career_win_percentage || 50) / 100

  const baseRating = 3.0 + titleFactor + experienceFactor + ppvFactor + winRate * 0.5
  return Math.min(Math.max(baseRating, 3.0), 5.0)
}

function calculateMerchandiseSales(wrestler: WrestlerCSVRow): number {
  // Estimate merchandise sales based on popularity tier and social media
  const tierMultiplier =
    wrestler.popularity_tier === "Main Eventer" ? 80 : wrestler.popularity_tier === "Midcard" ? 50 : 25
  const socialBonus = Math.min(wrestler.social_media_followers_millions * 2, 20)

  return Math.min(tierMultiplier + socialBonus, 100)
}

async function fetchAndProcessData() {
  try {
    console.log("[v0] Fetching WWE roster data...")
    const wweResponse = await fetch(WWE_CSV_URL)
    const wweText = await wweResponse.text()
    const wweData = parseCSV(wweText)

    console.log("[v0] Fetching other brand roster data...")
    const otherResponse = await fetch(OTHER_CSV_URL)
    const otherText = await otherResponse.text()
    const otherData = parseCSV(otherText)

    const allWrestlers = [...wweData, ...otherData]

    console.log(`[v0] Total wrestlers found: ${allWrestlers.length}`)
    console.log("[v0] Sample wrestlers:")

    // Display sample of processed data
    allWrestlers.slice(0, 10).forEach((wrestler) => {
      const promotion = mapPromotionName(wrestler.brand)
      const matchRating = calculateMatchRating(wrestler)
      const merchandiseSales = calculateMerchandiseSales(wrestler)

      console.log(`
  {
    id: "${wrestler.wrestler_id}",
    name: "${wrestler.wrestler_name}",
    promotion: "${promotion}",
    tier: "${wrestler.popularity_tier}",
    image: "/--encodeuricomponent-wrestler-wrestler-name-----wr.jpg",
    stats: {
      yearsActive: ${wrestler.years_active},
      championships: ${wrestler.total_title_reigns},
      matchRating: ${matchRating.toFixed(1)},
      socialFollowers: ${(wrestler.social_media_followers_millions * 1000000).toFixed(0)},
      merchandiseSales: ${merchandiseSales.toFixed(0)},
    },
  },`)
    })

    console.log(`\n[v0] Processing complete! Found ${allWrestlers.length} wrestlers across all promotions.`)

    // Group by promotion
    const byPromotion = allWrestlers.reduce(
      (acc, w) => {
        const promo = mapPromotionName(w.brand)
        acc[promo] = (acc[promo] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    console.log("[v0] Wrestlers by promotion:", byPromotion)

    // Group by tier
    const byTier = allWrestlers.reduce(
      (acc, w) => {
        acc[w.popularity_tier] = (acc[w.popularity_tier] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    console.log("[v0] Wrestlers by tier:", byTier)
  } catch (error) {
    console.error("[v0] Error fetching data:", error)
  }
}

fetchAndProcessData()
