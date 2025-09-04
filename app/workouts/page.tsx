import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Activity, ArrowLeft, Plus, Calendar, Clock, Flame } from "lucide-react"
import Link from "next/link"

export default async function WorkoutsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user workouts with exercise count
  const { data: workouts } = await supabase
    .from("workouts")
    .select(`
      *,
      exercises(count)
    `)
    .eq("user_id", data.user.id)
    .order("date_performed", { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <div className="bg-primary rounded-full p-2">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">My Workouts</h1>
            </div>
          </div>
          <Button asChild>
            <Link href="/workouts/new">
              <Plus className="h-4 w-4 mr-2" />
              New Workout
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {workouts && workouts.length > 0 ? (
          <div className="grid gap-6">
            {workouts.map((workout) => (
              <Card key={workout.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{workout.name}</CardTitle>
                      <CardDescription className="mt-1">{workout.description}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {workout.workout_type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span>{new Date(workout.date_performed).toLocaleDateString()}</span>
                    </div>
                    {workout.duration_minutes && (
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span>{workout.duration_minutes} min</span>
                      </div>
                    )}
                    {workout.calories_burned && (
                      <div className="flex items-center gap-2">
                        <Flame className="h-4 w-4 text-gray-500" />
                        <span>{workout.calories_burned} cal</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-gray-500" />
                      <span>{workout.exercises?.[0]?.count || 0} exercises</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Badge variant="outline" className="capitalize">
                      {workout.intensity} intensity
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <Activity className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No workouts yet</h3>
            <p className="text-gray-600 mb-6">Start your fitness journey by logging your first workout!</p>
            <Button asChild>
              <Link href="/workouts/new">
                <Plus className="h-4 w-4 mr-2" />
                Log Your First Workout
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
