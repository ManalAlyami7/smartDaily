"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function AdvancedRecurrence({ isPremium }: { isPremium: boolean }) {
  if (!isPremium) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Advanced Recurrence</CardTitle>
        <CardDescription>Premium feature - Create complex repeat patterns</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Repeat Pattern</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select pattern" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Every day</SelectItem>
              <SelectItem value="every-2-days">Every 2 days</SelectItem>
              <SelectItem value="weekly">Every week</SelectItem>
              <SelectItem value="biweekly">Every 2 weeks</SelectItem>
              <SelectItem value="monthly">Every month</SelectItem>
              <SelectItem value="custom">Custom pattern</SelectItem>
              <SelectItem value="first-monday">First Monday of month</SelectItem>
              <SelectItem value="after-maghrib">Every Friday after Maghrib</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
