"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Send, Loader2 } from "lucide-react"

interface ParsedReminder {
  title: string
  date: string
  time?: string
  category: string
  recurrence: string
  confidence: number
}

interface AIReminderInputProps {
  userId: string
  onReminderCreated: () => void
}

export function AIReminderInput({ userId, onReminderCreated }: AIReminderInputProps) {
  const [input, setText] = useState("")
  const [parsed, setParsed] = useState<ParsedReminder | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const handleParse = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setIsLoading(true)
    setError(null)
    setParsed(null)

    try {
      const res = await fetch("/api/parse-reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      })

      const data = await res.json()
      if (data.parsed) {
        setParsed(data.parsed)
      } else {
        setError("Could not parse reminder. Please try again.")
      }
    } catch (err) {
      setError("Failed to parse reminder")
    } finally {
      setIsLoading(false)
    }
  }

  const handleConfirm = async () => {
    if (!parsed) return

    setIsConfirming(true)
    try {
      const res = await fetch("/api/create-reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed,
          fromNLP: true,
        }),
      })

      if (res.ok) {
        setText("")
        setParsed(null)
        onReminderCreated()
      } else {
        setError("Failed to create reminder")
      }
    } catch (err) {
      setError("Failed to create reminder")
    } finally {
      setIsConfirming(false)
    }
  }

  return (
    <div className="space-y-4">
      <Card className="border-2 border-primary/20">
        <CardContent className="pt-6">
          <form onSubmit={handleParse} className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="E.g., 'Remind me to pay rent on the 28th at night' or 'Doctor appointment next Thursday at 5pm'"
                value={input}
                onChange={(e) => setText(e.target.value)}
                disabled={isLoading || isConfirming}
                className="text-base"
              />
              <Button type="submit" disabled={isLoading || !input.trim() || isConfirming} className="gap-2 px-6">
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {isLoading ? "Parsing..." : "Parse"}
              </Button>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
          </form>
        </CardContent>
      </Card>

      {parsed && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground">TITLE</label>
                <p className="text-lg font-semibold text-foreground">{parsed.title}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">DATE</label>
                  <p className="text-sm text-foreground">{parsed.date}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">TIME</label>
                  <p className="text-sm text-foreground">{parsed.time || "Not specified"}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">CATEGORY</label>
                  <p className="capitalize text-sm text-foreground">{parsed.category}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">CONFIDENCE</label>
                  <p className="text-sm text-foreground">{Math.round(parsed.confidence * 100)}%</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => {
                  setParsed(null)
                  setText("")
                }}
                disabled={isConfirming}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button onClick={handleConfirm} disabled={isConfirming} className="flex-1 gap-2">
                {isConfirming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {isConfirming ? "Creating..." : "Create Reminder"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
