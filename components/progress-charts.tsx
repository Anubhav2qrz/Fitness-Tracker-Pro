"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { TrendingUp } from "lucide-react"

interface ProgressLog {
  id: string
  metric_type: string
  value: number
  unit: string
  body_part: string | null
  recorded_date: string
  notes: string | null
}

interface Workout {
  date_performed: string
  duration_minutes: number | null
  calories_burned: number | null
  workout_type: string
}

interface ProgressChartsProps {
  progressLogs: ProgressLog[]
  workouts: Workout[]
}

export default function ProgressCharts({ progressLogs, workouts }: ProgressChartsProps) {
  // Prepare weight data
  const weightData = progressLogs
    .filter((log) => log.metric_type === "weight")
    .map((log) => ({
      date: new Date(log.recorded_date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      weight: log.value,
      fullDate: log.recorded_date,
    }))
    .sort((a, b) => new Date(a.fullDate).getTime() - new Date(b.fullDate).getTime())

  // Prepare workout frequency data (group by week)
  const workoutsByWeek = workouts.reduce(
    (acc, workout) => {
      const date = new Date(workout.date_performed)
      const weekStart = new Date(date.setDate(date.getDate() - date.getDay()))
      const weekKey = weekStart.toISOString().split("T")[0]

      if (!acc[weekKey]) {
        acc[weekKey] = {
          week: weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
          workouts: 0,
          calories: 0,
          duration: 0,
        }
      }

      acc[weekKey].workouts += 1
      acc[weekKey].calories += workout.calories_burned || 0
      acc[weekKey].duration += workout.duration_minutes || 0

      return acc
    },
    {} as Record<string, any>,
  )

  const workoutFrequencyData = Object.values(workoutsByWeek).slice(-8) // Last 8 weeks

  // Prepare calories burned data
  const caloriesData = workouts
    .filter((w) => w.calories_burned)
    .map((workout) => ({
      date: new Date(workout.date_performed).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      calories: workout.calories_burned,
      fullDate: workout.date_performed,
    }))
    .sort((a, b) => new Date(a.fullDate).getTime() - new Date(b.fullDate).getTime())
    .slice(-14) // Last 14 workouts

  return (
    <div className="space-y-6">
      {/* Weight Progress */}
      {weightData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Weight Progress</CardTitle>
            <CardDescription>Track your weight changes over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip
                  formatter={(value: number) => [`${value} kg`, "Weight"]}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ fill: "#2563eb", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Workout Frequency */}
      {workoutFrequencyData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Weekly Workout Frequency</CardTitle>
            <CardDescription>Number of workouts per week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={workoutFrequencyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip
                  formatter={(value: number, name: string) => {
                    if (name === "workouts") return [`${value} workouts`, "Workouts"]
                    if (name === "calories") return [`${value} cal`, "Total Calories"]
                    if (name === "duration") return [`${value} min`, "Total Duration"]
                    return [value, name]
                  }}
                />
                <Bar dataKey="workouts" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Calories Burned */}
      {caloriesData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Calories Burned</CardTitle>
            <CardDescription>Recent workout calorie burn</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={caloriesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value: number) => [`${value} cal`, "Calories Burned"]} />
                <Bar dataKey="calories" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {weightData.length === 0 && workoutFrequencyData.length === 0 && caloriesData.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <TrendingUp className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No progress data yet</h3>
            <p className="text-gray-600 mb-6">
              Start logging workouts and body measurements to see your progress charts!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
