import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { title, description, category, date, time, recurrence, fromNLP } = await request.json()

    if (!title || !date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { data, error } = await supabase.from("reminders").insert({
      user_id: user.id,
      title,
      description: description || null,
      category: category || "personal",
      date,
      time: time || null,
      recurrence: recurrence || "none",
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      reminder: data,
      message: `Reminder "${title}" created successfully!`,
    })
  } catch (error) {
    console.error("Create error:", error)
    return NextResponse.json({ error: "Failed to create reminder" }, { status: 500 })
  }
}
