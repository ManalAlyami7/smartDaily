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

    const searchParams = request.nextUrl.searchParams
    const filter = searchParams.get("filter") // "upcoming", "completed", "all"
    const category = searchParams.get("category")

    let query = supabase.from("reminders").select("*").eq("user_id", user.id)

    if (category) {
      query = query.eq("category", category)
    }

    if (filter === "upcoming") {
      query = query.eq("is_completed", false)
    } else if (filter === "completed") {
      query = query.eq("is_completed", true)
    }

    const { data, error } = await query.order("date", { ascending: true })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      reminders: data,
      count: data?.length || 0,
    })
  } catch (error) {
    console.error("Fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch reminders" }, { status: 500 })
  }
}
