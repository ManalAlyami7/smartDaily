"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Pill, Check } from "lucide-react"

interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  nextDue: string
  lastTaken?: string
}

export function MedicationTracker({ userId, isPremium }: { userId: string; isPremium: boolean }) {
  const [medications, setMedications] = useState<Medication[]>([])
  const [showAdd, setShowAdd] = useState(false)

  if (!isPremium) {
    return (
      <Card className="opacity-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pill className="w-5 h-5" />
            Medication Tracker
          </CardTitle>
          <CardDescription>Premium feature</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Pill className="w-5 h-5 text-red-500" />
          Medication Tracker
        </CardTitle>
        <CardDescription>Never miss a dose with smart reminders</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {medications.length === 0 ? (
          <div className="text-center py-8">
            <Pill className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground mb-4">No medications tracked yet</p>
            <Button onClick={() => setShowAdd(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Medication
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {medications.map((med) => (
              <div key={med.id} className="p-4 bg-muted rounded-lg flex items-start justify-between">
                <div>
                  <p className="font-semibold">{med.name}</p>
                  <p className="text-sm text-muted-foreground">{med.dosage}</p>
                  <p className="text-xs text-muted-foreground mt-1">Due: {med.nextDue}</p>
                </div>
                <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                  <Check className="w-3 h-3" />
                  Taken
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
