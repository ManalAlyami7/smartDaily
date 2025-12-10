"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Bell, X, CheckCircle2 } from "lucide-react"

interface Notification {
  id: string
  type: "reminder" | "suggestion" | "milestone"
  title: string
  message: string
  timestamp: Date
  read: boolean
  action?: () => void
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showCenter, setShowCenter] = useState(false)

  useEffect(() => {
    // Simulate notifications
    const simulateNotification = () => {
      const types: Array<"reminder" | "suggestion" | "milestone"> = ["reminder", "suggestion", "milestone"]
      const messages = [
        { title: "Reminder", message: "Time to pay your bills!" },
        { title: "Suggestion", message: "You've been productive! Keep it up" },
        { title: "Milestone", message: "You completed 10 reminders this week" },
      ]

      const random = Math.floor(Math.random() * messages.length)
      const msg = messages[random]

      addNotification(types[random], msg.title, msg.message)
    }

    // Uncomment to test notifications
    // const interval = setInterval(simulateNotification, 30000)
    // return () => clearInterval(interval)
  }, [])

  const addNotification = (type: "reminder" | "suggestion" | "milestone", title: string, message: string) => {
    const id = Math.random().toString()
    const notification: Notification = {
      id,
      type,
      title,
      message,
      timestamp: new Date(),
      read: false,
    }

    setNotifications((prev) => [notification, ...prev])

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      dismissNotification(id)
    }, 5000)
  }

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="relative">
      <Button variant="outline" size="icon" onClick={() => setShowCenter(!showCenter)} className="relative">
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center font-bold">
            {unreadCount}
          </span>
        )}
      </Button>

      {showCenter && (
        <div className="absolute right-0 top-12 w-80 max-h-96 overflow-y-auto bg-card border border-border rounded-lg shadow-lg z-50">
          {notifications.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No notifications</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map((notif) => (
                <div key={notif.id} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{notif.title}</h4>
                        {notif.type === "milestone" && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{notif.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">{notif.timestamp.toLocaleTimeString()}</p>
                    </div>
                    <button
                      onClick={() => dismissNotification(notif.id)}
                      className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
