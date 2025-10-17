"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { getPrediction, type PredictionResult } from "@/lib/prediction-client"
import { Loader2, Sparkles, TrendingUp, Trophy, Calendar, Star, Users, ShoppingBag } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export default function PredictPage() {
  const [loading, setLoading] = useState(false)
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Form state
  const [yearsActive, setYearsActive] = useState(10)
  const [championships, setChampionships] = useState(5)
  const [matchRating, setMatchRating] = useState(4.0)
  const [socialFollowers, setSocialFollowers] = useState(2000000)
  const [merchandiseSales, setMerchandiseSales] = useState(60)

  const handlePredict = async () => {
    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      const result = await getPrediction({
        yearsActive,
        championships,
        matchRating,
        socialFollowers,
        merchandiseSales,
      })
      setPrediction(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to get prediction")
    } finally {
      setLoading(false)
    }
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Main Eventer":
        return "text-[var(--tier-main-eventer)]"
      case "Midcard":
        return "text-[var(--tier-midcard)]"
      case "Enhancement":
        return "text-[var(--tier-enhancement)]"
      default:
        return "text-foreground"
    }
  }

  const getTierBadgeColor = (tier: string) => {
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border/40 bg-muted/30">
          <div className="container px-4 py-12 md:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm">
                <Sparkles className="h-4 w-4 text-[var(--nxt-primary)]" />
                <span className="text-muted-foreground">AI-Powered Predictions</span>
              </div>
              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Popularity Predictor</h1>
              <p className="text-lg text-muted-foreground text-balance leading-relaxed">
                Enter wrestler statistics to predict their popularity tier using our machine learning model. Get instant
                insights into what makes a Main Eventer.
              </p>
            </div>
          </div>
        </section>

        {/* Prediction Tool */}
        <section className="container px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Input Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Wrestler Statistics</CardTitle>
                  <CardDescription>Adjust the sliders to input wrestler career data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Years Active */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        Years Active
                      </Label>
                      <span className="text-sm font-semibold">{yearsActive} years</span>
                    </div>
                    <Slider
                      value={[yearsActive]}
                      onValueChange={(value) => setYearsActive(value[0])}
                      min={0}
                      max={30}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  {/* Championships */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        Championships Won
                      </Label>
                      <span className="text-sm font-semibold">{championships}</span>
                    </div>
                    <Slider
                      value={[championships]}
                      onValueChange={(value) => setChampionships(value[0])}
                      min={0}
                      max={25}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  {/* Match Rating */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-muted-foreground" />
                        Average Match Rating
                      </Label>
                      <span className="text-sm font-semibold">{matchRating.toFixed(1)} / 5.0</span>
                    </div>
                    <Slider
                      value={[matchRating]}
                      onValueChange={(value) => setMatchRating(value[0])}
                      min={0}
                      max={5}
                      step={0.1}
                      className="w-full"
                    />
                  </div>

                  {/* Social Followers */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        Social Media Followers
                      </Label>
                      <span className="text-sm font-semibold">{(socialFollowers / 1000000).toFixed(1)}M</span>
                    </div>
                    <Slider
                      value={[socialFollowers]}
                      onValueChange={(value) => setSocialFollowers(value[0])}
                      min={0}
                      max={20000000}
                      step={100000}
                      className="w-full"
                    />
                  </div>

                  {/* Merchandise Sales */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                        Merchandise Sales Index
                      </Label>
                      <span className="text-sm font-semibold">{merchandiseSales}%</span>
                    </div>
                    <Slider
                      value={[merchandiseSales]}
                      onValueChange={(value) => setMerchandiseSales(value[0])}
                      min={0}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <Button
                    onClick={handlePredict}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[var(--raw-primary)] via-[var(--smackdown-primary)] to-[var(--nxt-primary)] hover:opacity-90 text-white"
                    size="lg"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Predict Tier
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results */}
              <div className="space-y-6">
                {error && (
                  <Card className="border-destructive">
                    <CardHeader>
                      <CardTitle className="text-destructive">Error</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{error}</p>
                    </CardContent>
                  </Card>
                )}

                {prediction && (
                  <>
                    {/* Main Prediction */}
                    <Card className="border-2 border-[var(--nxt-primary)]/30">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="h-5 w-5" />
                          Prediction Result
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="text-center space-y-3">
                          <Badge className={`${getTierBadgeColor(prediction.tier)} text-lg px-4 py-2`}>
                            {prediction.tier}
                          </Badge>
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">Confidence Score</p>
                            <p className={`text-5xl font-bold ${getTierColor(prediction.tier)}`}>
                              {prediction.confidence}%
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                            Tier Breakdown
                          </p>

                          <div className="space-y-3">
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Main Eventer</span>
                                <span className="text-sm font-semibold text-[var(--tier-main-eventer)]">
                                  {prediction.breakdown.mainEventer}%
                                </span>
                              </div>
                              <Progress value={prediction.breakdown.mainEventer} className="h-2" />
                            </div>

                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Midcard</span>
                                <span className="text-sm font-semibold text-[var(--tier-midcard)]">
                                  {prediction.breakdown.midcard}%
                                </span>
                              </div>
                              <Progress value={prediction.breakdown.midcard} className="h-2" />
                            </div>

                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Enhancement</span>
                                <span className="text-sm font-semibold text-[var(--tier-enhancement)]">
                                  {prediction.breakdown.enhancement}%
                                </span>
                              </div>
                              <Progress value={prediction.breakdown.enhancement} className="h-2" />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Insights */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5" />
                          AI Insights
                        </CardTitle>
                        <CardDescription>Key factors influencing this prediction</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {prediction.insights.map((insight, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--nxt-primary)] flex-shrink-0" />
                              <p className="text-sm text-muted-foreground leading-relaxed">{insight}</p>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </>
                )}

                {!prediction && !error && (
                  <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                      <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-lg font-semibold mb-2">Ready to Predict</p>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        Adjust the wrestler statistics on the left and click "Predict Tier" to see the AI analysis
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Example Profiles */}
        <section className="border-t border-border/40 bg-muted/30">
          <div className="container px-4 py-12">
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight mb-2">Example Profiles</h2>
                <p className="text-muted-foreground">Try these preset wrestler profiles</p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card
                  className="cursor-pointer hover:border-[var(--tier-main-eventer)] transition-colors"
                  onClick={() => {
                    setYearsActive(15)
                    setChampionships(12)
                    setMatchRating(4.8)
                    setSocialFollowers(8000000)
                    setMerchandiseSales(85)
                  }}
                >
                  <CardHeader>
                    <CardTitle className="text-[var(--tier-main-eventer)]">Top Star</CardTitle>
                    <CardDescription>Veteran main eventer with strong credentials</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1">
                    <p>15 years active • 12 championships</p>
                    <p>4.8 match rating • 8M followers</p>
                    <p>85% merchandise sales</p>
                  </CardContent>
                </Card>

                <Card
                  className="cursor-pointer hover:border-[var(--tier-midcard)] transition-colors"
                  onClick={() => {
                    setYearsActive(8)
                    setChampionships(4)
                    setMatchRating(4.2)
                    setSocialFollowers(1500000)
                    setMerchandiseSales(55)
                  }}
                >
                  <CardHeader>
                    <CardTitle className="text-[var(--tier-midcard)]">Rising Talent</CardTitle>
                    <CardDescription>Solid midcard performer with potential</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1">
                    <p>8 years active • 4 championships</p>
                    <p>4.2 match rating • 1.5M followers</p>
                    <p>55% merchandise sales</p>
                  </CardContent>
                </Card>

                <Card
                  className="cursor-pointer hover:border-[var(--tier-enhancement)] transition-colors"
                  onClick={() => {
                    setYearsActive(3)
                    setChampionships(1)
                    setMatchRating(3.5)
                    setSocialFollowers(400000)
                    setMerchandiseSales(25)
                  }}
                >
                  <CardHeader>
                    <CardTitle className="text-[var(--tier-enhancement)]">Newcomer</CardTitle>
                    <CardDescription>Early career with room to grow</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1">
                    <p>3 years active • 1 championship</p>
                    <p>3.5 match rating • 400K followers</p>
                    <p>25% merchandise sales</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>WWE Popularity Predictor - Powered by Machine Learning</p>
            <p className="mt-2">Predictions are based on historical data and statistical analysis</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
