import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import WorkoutForm from "@/components/workout-form"
import { Button } from "@/components/ui/button"
import { Activity, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function NewWorkoutPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/workouts">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Workouts
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <div className="bg-primary rounded-full p-2">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Log New Workout</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create New Workout</h2>
          <p className="text-gray-600">Record your training session with detailed exercise tracking</p>
        </div>

        <WorkoutForm userId={data.user.id} />
      </div>
    </div>
  )
}
