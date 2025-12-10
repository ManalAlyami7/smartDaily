import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const now = new Date()
    const today = now.toISOString().split("T")[0]
    const currentTime = now.toTimeString().slice(0, 5)

    // Fetch reminders for today
    const { data: reminders } = await supabase
      .from("reminders")
      .select("*")
      .eq("user_id", user.id)
      .eq("date", today)
      .eq("is_completed", false)

    const dueReminders =
      reminders?.filter((reminder) => {
        if (!reminder.time) return true // No time specified, due all day
        return reminder.time <= currentTime
      }) || []

    return NextResponse.json({
      success: true,
      dueReminders,
      count: dueReminders.length,
      checkTime: now.toISOString(),
    })
  } catch (error) {
    console.error("Check due error:", error)
    return NextResponse.json({ error: "Failed to check due reminders" }, { status: 500 })
  }
}
