"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Clock, Zap } from "lucide-react"

interface DailyPlan {
  morning: string[]
  afternoon: string[]
  evening: string[]
  tips: string[]
}

export function AIDailyPlanner({ userId }: { userId: string }) {
  const [plan, setPlan] = useState<DailyPlan | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isPremium, setIsPremium] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    checkPremium()
  }, [userId])

  const checkPremium = async () => {
    const { data } = await supabase.from("profiles").select("is_premium").eq("id", userId).single()
    setIsPremium(data?.is_premium || false)
  }

  const generatePlan = async () => {
    if (!isPremium) {
      alert("Upgrade to Premium to use AI Daily Planner")
      return
    }

    setIsLoading(true)
    // In production, this would call an AI API
    const mockPlan: DailyPlan = {
      morning: ["Review your 3 top priorities", "Drink water and have breakfast", "Check calendar for meetings"],
      afternoon: ["Focus on deep work (90 min blocks)", "Take a 15-min walk break", "Respond to emails"],
      evening: ["Review what you accomplished", "Plan tomorrow's top 3 tasks", "Wind down 30 min before bed"],
      tips: ["Start with your hardest task", "Take breaks every 90 minutes", "Keep phone on do not disturb"],
    }

    setTimeout(() => {
      setPlan(mockPlan)
      setIsLoading(false)
    }, 1000)
  }

  if (!isPremium) {
    return (
      <Card className="opacity-50 pointer-events-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            AI Daily Planner
          </CardTitle>
          <CardDescription>Premium feature - Upgrade to unlock</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Get personalized daily plans powered by AI to maximize your productivity.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          AI Daily Planner
        </CardTitle>
        <CardDescription>Generate your personalized plan for today</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!plan ? (
          <Button onClick={generatePlan} disabled={isLoading} className="w-full gap-2">
            {isLoading ? "Generating..." : "Generate Daily Plan"}
            <Sparkles className="w-4 h-4" />
          </Button>
        ) : (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-amber-500" />
                Morning (6am - 12pm)
              </h4>
              <ul className="space-y-2">
                {plan.morning.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-primary font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-blue-500" />
                Afternoon (12pm - 6pm)
              </h4>
              <ul className="space-y-2">
                {plan.afternoon.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-secondary font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-purple-500" />
                Evening (6pm - 10pm)
              </h4>
              <ul className="space-y-2">
                {plan.evening.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-accent font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold flex items-center gap-2 mb-3 text-blue-900 dark:text-blue-100">
                <Zap className="w-4 h-4" />
                Pro Tips
              </h4>
              <ul className="space-y-2">
                {plan.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-sm text-blue-800 dark:text-blue-200">
                    <span className="font-bold">→</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button onClick={generatePlan} variant="outline" className="w-full bg-transparent">
              Regenerate Plan
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
