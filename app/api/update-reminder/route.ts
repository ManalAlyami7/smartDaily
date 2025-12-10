import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id, ...updates } = await request.json()

    if (!id) {
      return NextResponse.json({ error: "Missing reminder ID" }, { status: 400 })
    }

    // Verify ownership
    const { data: reminder } = await supabase.from("reminders").select("user_id").eq("id", id).single()

    if (!reminder || reminder.user_id !== user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data, error } = await supabase.from("reminders").update(updates).eq("id", id).select()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      reminder: data?.[0],
    })
  } catch (error) {
    console.error("Update error:", error)
    return NextResponse.json({ error: "Failed to update reminder" }, { status: 500 })
  }
}
