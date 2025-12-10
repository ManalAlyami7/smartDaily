"use client"

import type { User } from "@supabase/supabase-js"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { DashboardHeader } from "./dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Crown, Bell, Palette } from "lucide-react"

interface SettingsContentProps {
  user: User
}

export function SettingsContent({ user }: SettingsContentProps) {
  const [profile, setProfile] = useState<any>(null)
  const [displayName, setDisplayName] = useState("")
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  })
  const [theme, setTheme] = useState("light")
  const [isSaving, setIsSaving] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single()
      if (data) {
        setProfile(data)
        setDisplayName(data.display_name || "")
      }
    }
    fetchProfile()
  }, [user.id])

  const handleSaveProfile = async () => {
    setIsSaving(true)
    const { error } = await supabase.from("profiles").update({ display_name: displayName }).eq("id", user.id)

    if (!error) {
      setProfile({ ...profile, display_name: displayName })
    }
    setIsSaving(false)
  }

  const handleUpgradePremium = () => {
    // Stripe integration would go here
    alert("Premium upgrade coming soon! Starting at 9.99 SAR/month")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card/30">
      <DashboardHeader user={user} profile={profile} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>

        <Tabs defaultValue="account" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="premium">Premium</TabsTrigger>
          </TabsList>

          {/* Account Settings */}
          <TabsContent value="account" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Manage your account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email (Cannot be changed)</Label>
                  <Input id="email" type="email" value={user.email || ""} disabled />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    id="displayName"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>

                <Button onClick={handleSaveProfile} disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Deleting your account is permanent and cannot be undone.
                </p>
                <Button variant="destructive">Delete Account</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Choose how you want to be notified</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive reminders via email</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onChange={(checked) => setNotifications({ ...notifications, email: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Browser notifications on your device</p>
                  </div>
                  <Switch
                    checked={notifications.push}
                    onChange={(checked) => setNotifications({ ...notifications, push: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg opacity-50">
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Text message reminders (Premium)</p>
                  </div>
                  <Switch checked={notifications.sms} disabled />
                </div>

                <Button onClick={() => alert("Settings saved!")}>Save Preferences</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Theme
                </CardTitle>
                <CardDescription>Customize how SmartDaily looks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  {["light", "dark", "auto"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`p-4 rounded-lg border-2 transition-all capitalize ${
                        theme === t ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                      }`}
                    >
                      {t === "light" && "☀️"}
                      {t === "dark" && "🌙"}
                      {t === "auto" && "🔄"}
                      <p className="mt-2 font-medium text-sm">{t}</p>
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  <p className="font-medium">Color Scheme</p>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { name: "Lavender", color: "bg-purple-400" },
                      { name: "Teal", color: "bg-teal-400" },
                      { name: "Blue", color: "bg-blue-400" },
                      { name: "Pink", color: "bg-pink-400" },
                    ].map((scheme) => (
                      <button
                        key={scheme.name}
                        className={`p-4 rounded-lg border-2 border-border hover:border-primary/50 transition-all ${scheme.color}`}
                        title={scheme.name}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Premium Features */}
          <TabsContent value="premium" className="space-y-6">
            <Card className="border-amber-200 dark:border-amber-800 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-900 dark:text-amber-100">
                  <Crown className="w-5 h-5" />
                  SmartDaily Premium
                </CardTitle>
                <CardDescription className="text-amber-800 dark:text-amber-200">
                  Unlock powerful AI features
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!profile?.is_premium && (
                  <>
                    <div className="bg-white dark:bg-amber-900/20 p-6 rounded-lg space-y-4">
                      <h3 className="font-semibold text-lg">What's Included</h3>
                      <ul className="space-y-3">
                        <li className="flex gap-3">
                          <span className="text-green-500 font-bold">✓</span>
                          <span>AI Daily Planner - Get personalized daily schedules</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-500 font-bold">✓</span>
                          <span>Medication Reminders - Track doses with smart alerts</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-500 font-bold">✓</span>
                          <span>Smart Routines - Optimize your daily schedule</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-500 font-bold">✓</span>
                          <span>Advanced Recurrence - Custom repeat patterns</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-500 font-bold">✓</span>
                          <span>Evening Summary - Reflect on your day</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-500 font-bold">✓</span>
                          <span>SMS Notifications - Get reminders via text</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="text-green-500 font-bold">✓</span>
                          <span>Unlimited Reminders - No limits on what you can create</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white dark:bg-amber-900/20 p-6 rounded-lg space-y-3">
                      <div>
                        <p className="text-3xl font-bold">9.99 SAR</p>
                        <p className="text-sm text-muted-foreground">per month</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Or 69 SAR per year (save 17%)</p>
                    </div>

                    <Button onClick={handleUpgradePremium} size="lg" className="w-full">
                      Upgrade to Premium Now
                    </Button>
                  </>
                )}

                {profile?.is_premium && (
                  <div className="bg-green-50 dark:bg-green-950 p-6 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-green-600 dark:text-green-400 font-bold text-lg">✓</span>
                      <p className="font-semibold text-green-900 dark:text-green-100">You're a Premium Member!</p>
                    </div>
                    <p className="text-sm text-green-800 dark:text-green-200">
                      Thank you for your support. Enjoy all premium features!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
