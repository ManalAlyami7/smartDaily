"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CalendarSection({ userId }: { userId: string }) {
  const [reminders, setReminders] = useState<any[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date())
  const supabase = createClient()

  useEffect(() => {
    const fetchReminders = async () => {
      const { data } = await supabase.from("reminders").select("*").eq("user_id", userId)
      setReminders(data || [])
    }
    fetchReminders()
  }, [userId])

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(selectedDate)
  const firstDay = getFirstDayOfMonth(selectedDate)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const getReminderCountForDate = (day: number) => {
    const dateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(
      2,
      "0",
    )}-${String(day).padStart(2, "0")}`
    return reminders.filter((r) => r.date === dateStr).length
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calendar View</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center font-semibold mb-4">
            {selectedDate.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {days.map((day) => {
              const reminderCount = getReminderCountForDate(day)
              return (
                <div
                  key={day}
                  className="aspect-square flex items-center justify-center relative rounded-lg bg-card border border-border hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="text-sm font-medium">{day}</div>
                  {reminderCount > 0 && <div className="absolute bottom-1 right-1 w-2 h-2 bg-primary rounded-full" />}
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
