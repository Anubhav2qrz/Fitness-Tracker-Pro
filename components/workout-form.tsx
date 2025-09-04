"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { Plus, Trash2 } from "lucide-react"

interface Exercise {
  id: string
  exercise_name: string
  sets: number | null
  reps: number | null
  weight_kg: number | null
  distance_km: number | null
  duration_seconds: number | null
  notes: string
}

interface WorkoutFormProps {
  userId: string
}

export default function WorkoutForm({ userId }: WorkoutFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const [workoutData, setWorkoutData] = useState({
    name: "",
    description: "",
    workout_type: "other",
    intensity: "moderate",
    duration_minutes: "",
    calories_burned: "",
    date_performed: new Date().toISOString().split("T")[0],
  })

  const [exercises, setExercises] = useState<Exercise[]>([
    {
      id: "1",
      exercise_name: "",
      sets: null,
      reps: null,
      weight_kg: null,
      distance_km: null,
      duration_seconds: null,
      notes: "",
    },
  ])

  const addExercise = () => {
    const newExercise: Exercise = {
      id: Date.now().toString(),
      exercise_name: "",
      sets: null,
      reps: null,
      weight_kg: null,
      distance_km: null,
      duration_seconds: null,
      notes: "",
    }
    setExercises([...exercises, newExercise])
  }

  const removeExercise = (id: string) => {
    if (exercises.length > 1) {
      setExercises(exercises.filter((ex) => ex.id !== id))
    }
  }

  const updateExercise = (id: string, field: keyof Exercise, value: string | number) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === id
          ? {
              ...ex,
              [field]: field === "exercise_name" || field === "notes" ? value : value === "" ? null : Number(value),
            }
          : ex,
      ),
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      // Validate required fields
      if (!workoutData.name.trim()) {
        throw new Error("Workout name is required")
      }

      const validExercises = exercises.filter((ex) => ex.exercise_name.trim())
      if (validExercises.length === 0) {
        throw new Error("At least one exercise is required")
      }

      // Create workout
      const { data: workout, error: workoutError } = await supabase
        .from("workouts")
        .insert({
          user_id: userId,
          name: workoutData.name,
          description: workoutData.description || null,
          workout_type: workoutData.workout_type,
          intensity: workoutData.intensity,
          duration_minutes: workoutData.duration_minutes ? Number.parseInt(workoutData.duration_minutes) : null,
          calories_burned: workoutData.calories_burned ? Number.parseInt(workoutData.calories_burned) : null,
          date_performed: workoutData.date_performed,
        })
        .select()
        .single()

      if (workoutError) throw workoutError

      // Create exercises
      const exerciseInserts = validExercises.map((ex) => ({
        workout_id: workout.id,
        exercise_name: ex.exercise_name,
        sets: ex.sets,
        reps: ex.reps,
        weight_kg: ex.weight_kg,
        distance_km: ex.distance_km,
        duration_seconds: ex.duration_seconds,
        notes: ex.notes || null,
      }))

      const { error: exerciseError } = await supabase.from("exercises").insert(exerciseInserts)

      if (exerciseError) throw exerciseError

      router.push("/workouts")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Workout Details */}
      <Card>
        <CardHeader>
          <CardTitle>Workout Details</CardTitle>
          <CardDescription>Basic information about your workout session</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Workout Name *</Label>
              <Input
                id="name"
                value={workoutData.name}
                onChange={(e) => setWorkoutData({ ...workoutData, name: e.target.value })}
                placeholder="e.g., Morning Run, Chest & Triceps"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={workoutData.date_performed}
                onChange={(e) => setWorkoutData({ ...workoutData, date_performed: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="workout_type">Workout Type</Label>
              <Select
                value={workoutData.workout_type}
                onValueChange={(value) => setWorkoutData({ ...workoutData, workout_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cardio">Cardio</SelectItem>
                  <SelectItem value="strength">Strength Training</SelectItem>
                  <SelectItem value="flexibility">Flexibility</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="intensity">Intensity</Label>
              <Select
                value={workoutData.intensity}
                onValueChange={(value) => setWorkoutData({ ...workoutData, intensity: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                value={workoutData.duration_minutes}
                onChange={(e) => setWorkoutData({ ...workoutData, duration_minutes: e.target.value })}
                placeholder="e.g., 45"
                min="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="calories">Calories Burned</Label>
              <Input
                id="calories"
                type="number"
                value={workoutData.calories_burned}
                onChange={(e) => setWorkoutData({ ...workoutData, calories_burned: e.target.value })}
                placeholder="e.g., 300"
                min="1"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={workoutData.description}
              onChange={(e) => setWorkoutData({ ...workoutData, description: e.target.value })}
              placeholder="Optional notes about your workout..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Exercises */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Exercises</CardTitle>
              <CardDescription>Add the exercises you performed during this workout</CardDescription>
            </div>
            <Button type="button" variant="outline" onClick={addExercise}>
              <Plus className="h-4 w-4 mr-2" />
              Add Exercise
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {exercises.map((exercise, index) => (
            <div key={exercise.id} className="border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Exercise {index + 1}</h4>
                {exercises.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExercise(exercise.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2 md:col-span-2 lg:col-span-1">
                  <Label>Exercise Name *</Label>
                  <Input
                    value={exercise.exercise_name}
                    onChange={(e) => updateExercise(exercise.id, "exercise_name", e.target.value)}
                    placeholder="e.g., Push-ups, Bench Press"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Sets</Label>
                  <Input
                    type="number"
                    value={exercise.sets || ""}
                    onChange={(e) => updateExercise(exercise.id, "sets", e.target.value)}
                    placeholder="3"
                    min="1"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Reps</Label>
                  <Input
                    type="number"
                    value={exercise.reps || ""}
                    onChange={(e) => updateExercise(exercise.id, "reps", e.target.value)}
                    placeholder="12"
                    min="1"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Weight (kg)</Label>
                  <Input
                    type="number"
                    value={exercise.weight_kg || ""}
                    onChange={(e) => updateExercise(exercise.id, "weight_kg", e.target.value)}
                    placeholder="50"
                    min="0"
                    step="0.5"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Distance (km)</Label>
                  <Input
                    type="number"
                    value={exercise.distance_km || ""}
                    onChange={(e) => updateExercise(exercise.id, "distance_km", e.target.value)}
                    placeholder="5.0"
                    min="0"
                    step="0.1"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Duration (seconds)</Label>
                  <Input
                    type="number"
                    value={exercise.duration_seconds || ""}
                    onChange={(e) => updateExercise(exercise.id, "duration_seconds", e.target.value)}
                    placeholder="60"
                    min="1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  value={exercise.notes}
                  onChange={(e) => updateExercise(exercise.id, "notes", e.target.value)}
                  placeholder="Optional notes about this exercise..."
                  rows={2}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Saving Workout..." : "Save Workout"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/workouts")}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
