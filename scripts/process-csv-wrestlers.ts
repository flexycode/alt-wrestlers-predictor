interface WweRoster {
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
  avg_matches_per_month: number
  career_win_percentage: number
  social_media_followers_millions: number
  main_evented_ppv: number
  age: number
  weight_class: string
  popularity_tier: string
}

interface OtherBrandRoster {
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
  win_rate: number
  finisher_popularity: number
  social_media_followers_millions: number
  main_evented_ppv: number
  age: number
  weight_class: string
  popularity_tier: string
}

async function fetchAndProcessWrestlers() {
  console.log("[v0] Fetching WWE roster data...")
  const wweResponse = await fetch(
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/wwe_rosters-9WfVL8HFzqtKCQCnRzozWpA7ag4yww.csv",
  )
  const wweText = await wweResponse.text()

  console.log("[v0] Fetching other brand roster data...")
  const otherResponse = await fetch(
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/other_brand_rosters-aNB2fZ69a7IHiOucVfiRTGf9IyRpUH.csv",
  )
  const otherText = await otherResponse.text()

  // Parse CSV
  const parseCSV = (text: string): any[] => {
    const lines = text.trim().split("\n")
    const headers = lines[0].split(",")
    return lines.slice(1).map((line) => {
      const values = line.split(",")
      const obj: any = {}
      headers.forEach((header, i) => {
        obj[header.trim()] = values[i]?.trim()
      })
      return obj
    })
  }

  const wweWrestlers = parseCSV(wweText)
  const otherWrestlers = parseCSV(otherText)

  console.log(`[v0] Processed ${wweWrestlers.length} WWE wrestlers`)
  console.log(`[v0] Processed ${otherWrestlers.length} other brand wrestlers`)

  // Sample data
  console.log("[v0] Sample WWE wrestler:", wweWrestlers[0])
  console.log("[v0] Sample other brand wrestler:", otherWrestlers[0])

  return {
    wwe: wweWrestlers,
    other: otherWrestlers,
    total: wweWrestlers.length + otherWrestlers.length,
  }
}

fetchAndProcessWrestlers()
  .then((result) => {
    console.log(`[v0] Total wrestlers available: ${result.total}`)
  })
  .catch((error) => {
    console.error("[v0] Error fetching wrestler data:", error)
  })
