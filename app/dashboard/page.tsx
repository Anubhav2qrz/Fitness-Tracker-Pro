import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, User, TrendingUp, Target, Users, BookOpen, Award } from "lucide-react"
import Link from "next/link"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Get recent workouts count
  const { count: workoutCount } = await supabase
    .from("workouts")
    .select("*", { count: "exact", head: true })
    .eq("user_id", data.user.id)

  // For trainers: get client count (simulated for demo)
  const isTrainer = profile?.role === "trainer"
  const isAthlete = profile?.role === "athlete"
  const isStudent = profile?.role === "student"

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-full p-2">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">FitTracker Pro</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {profile?.full_name || "User"}!</span>
            <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium capitalize">
              {profile?.role || "General"}
            </div>
            <Button variant="outline" asChild>
              <Link href="/profile">Profile</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {isTrainer && "Trainer Dashboard"}
            {isAthlete && "Athlete Performance Center"}
            {isStudent && "Student Fitness Hub"}
            {!isTrainer && !isAthlete && !isStudent && `Welcome back, ${profile?.full_name || "User"}!`}
          </h2>
          <p className="text-gray-600">
            {isTrainer && "Manage your clients and create personalized workout plans"}
            {isAthlete && "Track your performance and optimize your training"}
            {isStudent && "Learn and grow with guided fitness programs"}
            {!isTrainer && !isAthlete && !isStudent && "Ready to continue your fitness journey?"}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{workoutCount || 0}</div>
              <p className="text-xs text-muted-foreground">Logged this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Weight</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile?.weight ? `${profile.weight} kg` : "Not set"}</div>
              <p className="text-xs text-muted-foreground">Last updated</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fitness Level</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">{profile?.fitness_level || "Not set"}</div>
              <p className="text-xs text-muted-foreground">Current level</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {isTrainer && "Active Clients"}
                {isAthlete && "Performance Score"}
                {isStudent && "Learning Progress"}
                {!isTrainer && !isAthlete && !isStudent && "Role"}
              </CardTitle>
              {isTrainer && <Users className="h-4 w-4 text-muted-foreground" />}
              {isAthlete && <Award className="h-4 w-4 text-muted-foreground" />}
              {isStudent && <BookOpen className="h-4 w-4 text-muted-foreground" />}
              {!isTrainer && !isAthlete && !isStudent && <User className="h-4 w-4 text-muted-foreground" />}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isTrainer && "12"}
                {isAthlete && "85%"}
                {isStudent && "Level 3"}
                {!isTrainer && !isAthlete && !isStudent && "General"}
              </div>
              <p className="text-xs text-muted-foreground">
                {isTrainer && "Under your guidance"}
                {isAthlete && "This month"}
                {isStudent && "Fitness fundamentals"}
                {!isTrainer && !isAthlete && !isStudent && "Account type"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Common Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Log New Workout</CardTitle>
              <CardDescription>Record your latest training session</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link href="/workouts/new">Start Logging</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>View Progress</CardTitle>
              <CardDescription>Check your fitness analytics and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/progress">View Analytics</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Update Profile</CardTitle>
              <CardDescription>Manage your personal information and goals</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/profile">Edit Profile</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Trainer-specific actions */}
          {isTrainer && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Client Management</CardTitle>
                  <CardDescription>View and manage your client roster</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" asChild>
                    <Link href="/trainer/clients">Manage Clients</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Create Workout Plans</CardTitle>
                  <CardDescription>Design custom programs for your clients</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/trainer/plans">Create Plans</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Client Progress</CardTitle>
                  <CardDescription>Monitor client achievements and goals</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/trainer/progress">View Progress</Link>
                  </Button>
                </CardContent>
              </Card>
            </>
          )}

          {/* Athlete-specific actions */}
          {isAthlete && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Performance Analytics</CardTitle>
                  <CardDescription>Advanced metrics and performance insights</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" asChild>
                    <Link href="/athlete/analytics">View Analytics</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Competition Prep</CardTitle>
                  <CardDescription>Track training for upcoming competitions</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/athlete/competitions">Manage Competitions</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recovery Tracking</CardTitle>
                  <CardDescription>Monitor rest, sleep, and recovery metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/athlete/recovery">Track Recovery</Link>
                  </Button>
                </CardContent>
              </Card>
            </>
          )}

          {/* Student-specific actions */}
          {isStudent && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Learning Modules</CardTitle>
                  <CardDescription>Access fitness education and tutorials</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" asChild>
                    <Link href="/student/learn">Start Learning</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Guided Workouts</CardTitle>
                  <CardDescription>Follow structured beginner-friendly programs</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/student/guided">Browse Programs</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Study Groups</CardTitle>
                  <CardDescription>Connect with other students for motivation</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/student/groups">Join Groups</Link>
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
