import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, ArrowLeft, Plus, TrendingUp, Target, Calendar } from "lucide-react"
import Link from "next/link"
import ProgressCharts from "@/components/progress-charts"
import ProgressForm from "@/components/progress-form"

export default async function ProgressPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get progress logs
  const { data: progressLogs } = await supabase
    .from("progress_logs")
    .select("*")
    .eq("user_id", data.user.id)
    .order("recorded_date", { ascending: true })

  // Get workout stats for the last 30 days
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const { data: recentWorkouts } = await supabase
    .from("workouts")
    .select("date_performed, duration_minutes, calories_burned, workout_type")
    .eq("user_id", data.user.id)
    .gte("date_performed", thirtyDaysAgo.toISOString().split("T")[0])
    .order("date_performed", { ascending: true })

  // Calculate stats
  const totalWorkouts = recentWorkouts?.length || 0
  const totalCalories = recentWorkouts?.reduce((sum, w) => sum + (w.calories_burned || 0), 0) || 0
  const avgDuration = recentWorkouts?.length
    ? Math.round(recentWorkouts.reduce((sum, w) => sum + (w.duration_minutes || 0), 0) / recentWorkouts.length)
    : 0

  // Get latest weight
  const latestWeight = progressLogs?.filter((log) => log.metric_type === "weight").slice(-1)[0]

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
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Progress Tracking</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Fitness Progress</h2>
          <p className="text-gray-600">Track your journey and celebrate your achievements</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Workouts (30 days)</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalWorkouts}</div>
              <p className="text-xs text-muted-foreground">
                {totalWorkouts > 0 ? `${Math.round((totalWorkouts / 30) * 7)} per week avg` : "Start logging workouts"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Calories</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCalories.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Burned in last 30 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgDuration} min</div>
              <p className="text-xs text-muted-foreground">Per workout session</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Weight</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{latestWeight ? `${latestWeight.value} kg` : "Not set"}</div>
              <p className="text-xs text-muted-foreground">
                {latestWeight ? new Date(latestWeight.recorded_date).toLocaleDateString() : "Log your weight"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Charts */}
          <div className="lg:col-span-2">
            <ProgressCharts progressLogs={progressLogs || []} workouts={recentWorkouts || []} />
          </div>

          {/* Progress Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Log Progress
                </CardTitle>
                <CardDescription>Record your body measurements and fitness metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ProgressForm userId={data.user.id} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
