import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

interface ParsedReminder {
  title: string
  date: string
  time?: string
  category: string
  recurrence: string
  confidence: number
}

// Simple NLP parser using pattern matching
function parseReminderText(text: string): Partial<ParsedReminder> {
  const categories = ["work", "health", "bills", "shopping", "personal", "appointments"]

  // Extract category
  let category = "personal"
  for (const cat of categories) {
    if (text.toLowerCase().includes(cat)) {
      category = cat
      break
    }
  }

  // Extract time patterns
  let time: string | undefined
  const timePatterns = [/(\d{1,2}):(\d{2})\s?(am|pm)?/i, /(morning|afternoon|evening|night|noon|midnight)/i]

  for (const pattern of timePatterns) {
    const match = text.match(pattern)
    if (match) {
      if (match[1] && match[2]) {
        time = `${String(match[1]).padStart(2, "0")}:${match[2]}`
      } else if (match[1]) {
        const timeMap: Record<string, string> = {
          morning: "09:00",
          afternoon: "14:00",
          evening: "18:00",
          night: "21:00",
          noon: "12:00",
          midnight: "00:00",
        }
        time = timeMap[match[1].toLowerCase()]
      }
      break
    }
  }

  // Extract date patterns
  let date = new Date().toISOString().split("T")[0]
  const datePatterns = [
    /(?:on\s+)?(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?(\w+)/i,
    /(tomorrow|today|next\s+\w+)/i,
    /(\d{4})-(\d{1,2})-(\d{1,2})/,
  ]

  for (const pattern of datePatterns) {
    const match = text.match(pattern)
    if (match) {
      if (match[3]) {
        date = `${match[1]}-${String(match[2]).padStart(2, "0")}-${String(match[3]).padStart(2, "0")}`
      } else if (match[1]) {
        const now = new Date()
        if (match[1].toLowerCase() === "tomorrow") {
          now.setDate(now.getDate() + 1)
        } else if (match[1].toLowerCase().startsWith("next")) {
          now.setDate(now.getDate() + 7)
        }
        date = now.toISOString().split("T")[0]
      }
      break
    }
  }

  // Extract recurrence
  let recurrence = "none"
  if (text.match(/every\s+(\w+)/i)) {
    const match = text.match(/every\s+(\w+)/i)
    if (match?.[1]) {
      const freq = match[1].toLowerCase()
      if (freq.includes("day")) recurrence = "daily"
      if (freq.includes("week")) recurrence = "weekly"
      if (freq.includes("month")) recurrence = "monthly"
      if (freq.includes("friday")) recurrence = "weekly"
    }
  }

  // Extract title (first few meaningful words)
  const title = text.replace(/(?:remind|tell|alert|notify)\s+(?:me|to)\s+/i, "").split(/\s+(?:on|at|in|every)/i)[0]

  return {
    title: title.trim(),
    date,
    time,
    category,
    recurrence,
    confidence: 0.85,
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "Missing text parameter" }, { status: 400 })
    }

    const parsed = parseReminderText(text)

    return NextResponse.json({
      success: true,
      parsed,
      message: `Parsed reminder: "${parsed.title}" on ${parsed.date}${parsed.time ? ` at ${parsed.time}` : ""}`,
    })
  } catch (error) {
    console.error("Parse error:", error)
    return NextResponse.json({ error: "Failed to parse reminder" }, { status: 500 })
  }
}
