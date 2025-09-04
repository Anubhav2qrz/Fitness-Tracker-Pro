"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"

interface ProgressFormProps {
  userId: string
}

export default function ProgressForm({ userId }: ProgressFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const [formData, setFormData] = useState({
    metric_type: "weight",
    value: "",
    unit: "kg",
    body_part: "",
    recorded_date: new Date().toISOString().split("T")[0],
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    const supabase = createClient()

    try {
      if (!formData.value || Number.parseFloat(formData.value) <= 0) {
        throw new Error("Please enter a valid measurement value")
      }

      const insertData = {
        user_id: userId,
        metric_type: formData.metric_type,
        value: Number.parseFloat(formData.value),
        unit: formData.unit,
        body_part: formData.body_part || null,
        recorded_date: formData.recorded_date,
        notes: formData.notes || null,
      }

      const { error } = await supabase.from("progress_logs").insert(insertData)

      if (error) throw error

      setSuccess(true)
      setFormData({
        metric_type: "weight",
        value: "",
        unit: "kg",
        body_part: "",
        recorded_date: new Date().toISOString().split("T")[0],
        notes: "",
      })

      // Refresh the page to show new data
      router.refresh()
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const getUnitOptions = () => {
    switch (formData.metric_type) {
      case "weight":
        return ["kg", "lbs"]
      case "body_fat":
        return ["%"]
      case "muscle_mass":
        return ["kg", "lbs"]
      case "measurements":
        return ["cm", "inches"]
      default:
        return ["kg"]
    }
  }

  const showBodyPartField = formData.metric_type === "measurements"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="metric_type">Metric Type</Label>
        <Select
          value={formData.metric_type}
          onValueChange={(value) => {
            setFormData({
              ...formData,
              metric_type: value,
              unit: value === "body_fat" ? "%" : "kg",
              body_part: "",
            })
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="weight">Weight</SelectItem>
            <SelectItem value="body_fat">Body Fat</SelectItem>
            <SelectItem value="muscle_mass">Muscle Mass</SelectItem>
            <SelectItem value="measurements">Body Measurements</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {showBodyPartField && (
        <div className="space-y-2">
          <Label htmlFor="body_part">Body Part</Label>
          <Select value={formData.body_part} onValueChange={(value) => setFormData({ ...formData, body_part: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select body part" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="chest">Chest</SelectItem>
              <SelectItem value="waist">Waist</SelectItem>
              <SelectItem value="hips">Hips</SelectItem>
              <SelectItem value="thigh">Thigh</SelectItem>
              <SelectItem value="bicep">Bicep</SelectItem>
              <SelectItem value="neck">Neck</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="value">Value</Label>
          <Input
            id="value"
            type="number"
            value={formData.value}
            onChange={(e) => setFormData({ ...formData, value: e.target.value })}
            placeholder="Enter value"
            step="0.1"
            min="0"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="unit">Unit</Label>
          <Select value={formData.unit} onValueChange={(value) => setFormData({ ...formData, unit: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {getUnitOptions().map((unit) => (
                <SelectItem key={unit} value={unit}>
                  {unit}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="recorded_date">Date</Label>
        <Input
          id="recorded_date"
          type="date"
          value={formData.recorded_date}
          onChange={(e) => setFormData({ ...formData, recorded_date: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes (Optional)</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any additional notes..."
          rows={3}
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-md p-3">
          <p className="text-sm text-green-600">Progress logged successfully!</p>
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Logging..." : "Log Progress"}
      </Button>
    </form>
  )
}
