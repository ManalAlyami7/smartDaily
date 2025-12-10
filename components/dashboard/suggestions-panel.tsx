"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, Heart, Droplet, BookOpen, Moon } from "lucide-react"

const suggestions = [
  {
    icon: Droplet,
    title: "Drink Water",
    description: "You haven't logged a water intake today",
    color: "text-blue-500",
  },
  {
    icon: Heart,
    title: "Health Check-in",
    description: "Take a moment to reflect on your wellness",
    color: "text-red-500",
  },
  {
    icon: BookOpen,
    title: "Learning Time",
    description: "Dedicate 30 minutes to learning something new",
    color: "text-green-500",
  },
  {
    icon: Moon,
    title: "Evening Routine",
    description: "Prepare for a good night's rest",
    color: "text-purple-500",
  },
]

export function SuggestionsPanel({ userId }: { userId: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold flex items-center gap-2 mb-6">
          <Lightbulb className="w-8 h-8 text-amber-500" />
          Smart Suggestions
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {suggestions.map((suggestion) => {
          const Icon = suggestion.icon
          return (
            <Card key={suggestion.title} className="card-hover">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Icon className={`w-6 h-6 ${suggestion.color}`} />
                </div>
                <CardTitle className="text-lg mt-2">{suggestion.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                <Button variant="outline" className="w-full bg-transparent">
                  {suggestion.title === "Drink Water" ? "Log Water" : "Take Action"}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
        <CardHeader>
          <CardTitle>Premium Features</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>AI Daily Planner - Get personalized daily plans</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Medication Reminders - Never miss a dose</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Smart Routines - Optimize your schedule</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Advanced Analytics - Track your productivity</span>
            </li>
          </ul>
          <Button className="w-full mt-4">Upgrade to Premium</Button>
        </CardContent>
      </Card>
    </div>
  )
}
