"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, CheckCircle2, Circle, Clock } from "lucide-react"
import { CreateReminderDialog } from "./create-reminder-dialog"
import { AIReminderInput } from "./ai-reminder-input"

interface Reminder {
  id: string
  title: string
  description?: string
  category: string
  date: string
  time?: string
  is_completed: boolean
}

export function RemindersSection({ userId }: { userId: string }) {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [dueReminders, setDueReminders] = useState<Reminder[]>([])
  const supabase = createClient()

  useEffect(() => {
    fetchReminders()
    checkDueReminders()

    // Check for due reminders every minute
    const interval = setInterval(checkDueReminders, 60000)
    return () => clearInterval(interval)
  }, [userId])

  const fetchReminders = async () => {
    setIsLoading(true)
    const { data } = await supabase
      .from("reminders")
      .select("*")
      .eq("user_id", userId)
      .order("date", { ascending: true })
    setReminders(data || [])
    setIsLoading(false)
  }

  const checkDueReminders = async () => {
    const res = await fetch("/api/check-due-reminders")
    const data = await res.json()
    if (data.dueReminders) {
      setDueReminders(data.dueReminders)

      // Show browser notification if available
      if ("Notification" in window && Notification.permission === "granted") {
        data.dueReminders.forEach((reminder: Reminder) => {
          new Notification(`Reminder: ${reminder.title}`, {
            body: reminder.description || "Time for your reminder!",
            icon: "/icon.svg",
            tag: `reminder-${reminder.id}`,
          })
        })
      }
    }
  }

  const toggleComplete = async (id: string, isCompleted: boolean) => {
    await supabase.from("reminders").update({ is_completed: !isCompleted }).eq("id", id)
    fetchReminders()
  }

  const deleteReminder = async (id: string) => {
    await supabase.from("reminders").delete().eq("id", id)
    fetchReminders()
  }

  const handleReminderCreated = () => {
    fetchReminders()
    setShowCreateDialog(false)
  }

  const upcomingReminders = reminders.filter((r) => !r.is_completed)
  const categoryColors: Record<string, string> = {
    work: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    health: "bg-red-500/10 text-red-700 dark:text-red-400",
    bills: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    shopping: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
    personal: "bg-green-500/10 text-green-700 dark:text-green-400",
    appointments: "bg-pink-500/10 text-pink-700 dark:text-pink-400",
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Your Reminders</h2>
        <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          New Reminder
        </Button>
      </div>

      {/* AI Natural Language Input */}
      <AIReminderInput userId={userId} onReminderCreated={handleReminderCreated} />

      {/* Due Reminders Alert */}
      {dueReminders.length > 0 && (
        <Card className="bg-amber-500/10 border-amber-200 dark:border-amber-800">
          <CardContent className="p-4">
            <div className="flex gap-3 items-start">
              <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-amber-900 dark:text-amber-200">
                  You have {dueReminders.length} due reminder{dueReminders.length !== 1 ? "s" : ""}
                </h3>
                <p className="text-sm text-amber-800 dark:text-amber-300 mt-1">
                  {dueReminders.map((r) => r.title).join(", ")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <CreateReminderDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        userId={userId}
        onReminderCreated={handleReminderCreated}
      />

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Loading your reminders...</div>
      ) : upcomingReminders.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">No reminders yet</p>
            <Button onClick={() => setShowCreateDialog(true)} variant="outline">
              Create your first reminder
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {upcomingReminders.map((reminder) => (
            <Card key={reminder.id} className="card-hover">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleComplete(reminder.id, reminder.is_completed)}
                    className="mt-1 flex-shrink-0"
                  >
                    {reminder.is_completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground">{reminder.title}</h3>
                    {reminder.description && (
                      <p className="text-sm text-muted-foreground mt-1">{reminder.description}</p>
                    )}
                    <div className="flex gap-2 mt-3">
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${
                          categoryColors[reminder.category] || "bg-gray-500/10 text-gray-700 dark:text-gray-400"
                        }`}
                      >
                        {reminder.category}
                      </span>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                        {reminder.date}
                        {reminder.time && ` at ${reminder.time}`}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteReminder(reminder.id)}
                    className="flex-shrink-0 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
