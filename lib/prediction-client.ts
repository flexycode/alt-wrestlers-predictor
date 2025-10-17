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

export async function getPrediction(input: PredictionInput): Promise<PredictionResult> {
  const response = await fetch("/api/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Failed to get prediction")
  }

  return response.json()
}

export type { PredictionInput, PredictionResult }
