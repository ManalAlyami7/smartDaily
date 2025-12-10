import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

interface Suggestion {
  id: string
  type: string
  title: string
  description: string
  icon: string
  action: string
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: reminders } = await supabase
      .from("reminders")
      .select("*")
      .eq("user_id", user.id)
      .eq("is_completed", false)

    const suggestions: Suggestion[] = []
    const now = new Date()
    const todayStr = now.toISOString().split("T")[0]

    // Check for upcoming reminders
    if (reminders && reminders.length > 0) {
      const todayReminders = reminders.filter((r) => r.date === todayStr)
      if (todayReminders.length === 0) {
        suggestions.push({
          id: "check-today",
          type: "info",
          title: "Check Today's Schedule",
          description: "You have no reminders scheduled for today",
          icon: "calendar",
          action: "view_reminders",
        })
      }
    }

    // Health suggestions
    suggestions.push({
      id: "hydration",
      type: "health",
      title: "Drink Water",
      description: "Stay hydrated throughout the day",
      icon: "droplet",
      action: "log_water",
    })

    // Time-based suggestions
    const hour = now.getHours()
    if (hour >= 21) {
      suggestions.push({
        id: "evening-routine",
        type: "wellness",
        title: "Evening Routine",
        description: "Prepare for a good night's rest",
        icon: "moon",
        action: "view_suggestions",
      })
    }

    // Category suggestions
    const categories = reminders?.map((r) => r.category) || []
    const hasHealth = categories.includes("health")
    const hasBills = categories.includes("bills")

    if (!hasHealth) {
      suggestions.push({
        id: "add-health",
        type: "suggestion",
        title: "Add Health Reminders",
        description: "Track medications and appointments",
        icon: "heart",
        action: "create_reminder",
      })
    }

    if (!hasBills) {
      suggestions.push({
        id: "add-bills",
        type: "suggestion",
        title: "Track Bills",
        description: "Never miss a payment again",
        icon: "credit-card",
        action: "create_reminder",
      })
    }

    return NextResponse.json({
      success: true,
      suggestions: suggestions.slice(0, 4),
      timestamp: now.toISOString(),
    })
  } catch (error) {
    console.error("Suggestions error:", error)
    return NextResponse.json({ error: "Failed to generate suggestions" }, { status: 500 })
  }
}
