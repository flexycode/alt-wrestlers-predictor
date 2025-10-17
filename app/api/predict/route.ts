import { type NextRequest, NextResponse } from "next/server"

interface PredictionInput {
  yearsActive: number
  championships: number
  matchRating: number
  socialFollowers: number
  merchandiseSales: number
}

interface PredictionResult {
  tier: "Main Eventer" | "Midcard" | "Enhancement"
  confidence: number
  breakdown: {
    mainEventer: number
    midcard: number
    enhancement: number
  }
  insights: string[]
}

// Simulated ML model using weighted scoring algorithm
function predictTier(input: PredictionInput): PredictionResult {
  // Normalize inputs to 0-1 scale
  const normalizedYears = Math.min(input.yearsActive / 25, 1)
  const normalizedChampionships = Math.min(input.championships / 20, 1)
  const normalizedRating = input.matchRating / 5
  const normalizedFollowers = Math.min(input.socialFollowers / 20000000, 1)
  const normalizedMerchandise = input.merchandiseSales / 100

  // Weighted scoring for each tier
  const weights = {
    yearsActive: 0.15,
    championships: 0.25,
    matchRating: 0.2,
    socialFollowers: 0.2,
    merchandiseSales: 0.2,
  }

  // Calculate base score (0-100)
  const baseScore =
    normalizedYears * weights.yearsActive * 100 +
    normalizedChampionships * weights.championships * 100 +
    normalizedRating * weights.matchRating * 100 +
    normalizedFollowers * weights.socialFollowers * 100 +
    normalizedMerchandise * weights.merchandiseSales * 100

  // Calculate tier probabilities with some variance
  let mainEventerScore = 0
  let midcardScore = 0
  let enhancementScore = 0

  if (baseScore >= 70) {
    mainEventerScore = Math.min(baseScore + Math.random() * 10, 100)
    midcardScore = Math.max(100 - mainEventerScore - Math.random() * 20, 0)
    enhancementScore = Math.max(100 - mainEventerScore - midcardScore, 0)
  } else if (baseScore >= 45) {
    midcardScore = Math.min(baseScore + Math.random() * 15, 100)
    mainEventerScore = Math.max(Math.random() * 30, 0)
    enhancementScore = Math.max(100 - mainEventerScore - midcardScore, 0)
  } else {
    enhancementScore = Math.min(100 - baseScore + Math.random() * 20, 100)
    midcardScore = Math.max(Math.random() * 30, 0)
    mainEventerScore = Math.max(100 - enhancementScore - midcardScore, 0)
  }

  // Normalize to 100%
  const total = mainEventerScore + midcardScore + enhancementScore
  mainEventerScore = (mainEventerScore / total) * 100
  midcardScore = (midcardScore / total) * 100
  enhancementScore = (enhancementScore / total) * 100

  // Determine predicted tier
  let tier: "Main Eventer" | "Midcard" | "Enhancement"
  let confidence: number

  if (mainEventerScore > midcardScore && mainEventerScore > enhancementScore) {
    tier = "Main Eventer"
    confidence = mainEventerScore
  } else if (midcardScore > enhancementScore) {
    tier = "Midcard"
    confidence = midcardScore
  } else {
    tier = "Enhancement"
    confidence = enhancementScore
  }

  // Generate insights
  const insights: string[] = []

  if (input.championships >= 8) {
    insights.push("Strong championship history indicates main event potential")
  } else if (input.championships <= 2) {
    insights.push("Limited championship experience may affect tier placement")
  }

  if (input.matchRating >= 4.5) {
    insights.push("Excellent match quality is a key factor for top-tier status")
  } else if (input.matchRating < 4.0) {
    insights.push("Match quality could be improved to reach higher tiers")
  }

  if (input.socialFollowers >= 5000000) {
    insights.push("Strong social media presence boosts marketability")
  } else if (input.socialFollowers < 1000000) {
    insights.push("Growing social media following could increase popularity")
  }

  if (input.merchandiseSales >= 75) {
    insights.push("High merchandise sales indicate strong fan connection")
  } else if (input.merchandiseSales < 40) {
    insights.push("Merchandise sales suggest room for brand development")
  }

  if (input.yearsActive >= 15) {
    insights.push("Extensive experience contributes to veteran status")
  } else if (input.yearsActive < 5) {
    insights.push("Relatively new to the industry with growth potential")
  }

  return {
    tier,
    confidence: Math.round(confidence),
    breakdown: {
      mainEventer: Math.round(mainEventerScore),
      midcard: Math.round(midcardScore),
      enhancement: Math.round(enhancementScore),
    },
    insights: insights.slice(0, 3), // Return top 3 insights
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const { yearsActive, championships, matchRating, socialFollowers, merchandiseSales } = body

    if (
      typeof yearsActive !== "number" ||
      typeof championships !== "number" ||
      typeof matchRating !== "number" ||
      typeof socialFollowers !== "number" ||
      typeof merchandiseSales !== "number"
    ) {
      return NextResponse.json({ error: "Invalid input: all fields must be numbers" }, { status: 400 })
    }

    if (yearsActive < 0 || yearsActive > 50) {
      return NextResponse.json({ error: "Years active must be between 0 and 50" }, { status: 400 })
    }

    if (championships < 0 || championships > 50) {
      return NextResponse.json({ error: "Championships must be between 0 and 50" }, { status: 400 })
    }

    if (matchRating < 0 || matchRating > 5) {
      return NextResponse.json({ error: "Match rating must be between 0 and 5" }, { status: 400 })
    }

    if (socialFollowers < 0) {
      return NextResponse.json({ error: "Social followers must be non-negative" }, { status: 400 })
    }

    if (merchandiseSales < 0 || merchandiseSales > 100) {
      return NextResponse.json({ error: "Merchandise sales must be between 0 and 100" }, { status: 400 })
    }

    // Simulate processing delay (like a real ML model)
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Get prediction
    const prediction = predictTier({
      yearsActive,
      championships,
      matchRating,
      socialFollowers,
      merchandiseSales,
    })

    return NextResponse.json(prediction)
  } catch (error) {
    console.error("[v0] Prediction API error:", error)
    return NextResponse.json({ error: "Failed to process prediction" }, { status: 500 })
  }
}
