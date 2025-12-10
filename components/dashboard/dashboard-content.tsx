"use client"

import { useState, useEffect } from "react"
import type { User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase/client"
import { DashboardHeader } from "./dashboard-header"
import { RemindersSection } from "./reminders-section"
import { CalendarSection } from "./calendar-section"
import { SuggestionsPanel } from "./suggestions-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, ListTodo, Sparkles } from "lucide-react"

interface DashboardContentProps {
  user: User
}

export function DashboardContent({ user }: DashboardContentProps) {
  const [profile, setProfile] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("reminders")

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient()
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single()
      setProfile(data)
    }
    fetchProfile()
  }, [user.id])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card/30">
      <DashboardHeader user={user} profile={profile} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="reminders" className="gap-2">
              <ListTodo className="w-4 h-4" />
              Reminders
            </TabsTrigger>
            <TabsTrigger value="calendar" className="gap-2">
              <Calendar className="w-4 h-4" />
              Calendar
            </TabsTrigger>
            <TabsTrigger value="suggestions" className="gap-2">
              <Sparkles className="w-4 h-4" />
              Suggestions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reminders" className="space-y-6 mt-6">
            <RemindersSection userId={user.id} />
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6 mt-6">
            <CalendarSection userId={user.id} />
          </TabsContent>

          <TabsContent value="suggestions" className="space-y-6 mt-6">
            <SuggestionsPanel userId={user.id} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
