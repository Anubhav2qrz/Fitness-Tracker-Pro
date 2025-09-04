import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, ArrowLeft, Play, CheckCircle, Clock, Star } from "lucide-react"
import Link from "next/link"

export default async function StudentLearnPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile and verify student role
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (profile?.role !== "student") {
    redirect("/dashboard")
  }

  // Mock learning modules
  const learningModules = [
    {
      id: "1",
      title: "Fitness Fundamentals",
      description: "Learn the basics of exercise science and proper form",
      duration: "45 min",
      difficulty: "Beginner",
      completed: true,
      rating: 4.8,
      lessons: 8,
    },
    {
      id: "2",
      title: "Nutrition Basics",
      description: "Understanding macronutrients and meal planning",
      duration: "60 min",
      difficulty: "Beginner",
      completed: true,
      rating: 4.9,
      lessons: 10,
    },
    {
      id: "3",
      title: "Strength Training 101",
      description: "Progressive overload and resistance training principles",
      duration: "75 min",
      difficulty: "Intermediate",
      completed: false,
      rating: 4.7,
      lessons: 12,
    },
    {
      id: "4",
      title: "Cardiovascular Health",
      description: "Heart health, endurance training, and aerobic exercise",
      duration: "50 min",
      difficulty: "Beginner",
      completed: false,
      rating: 4.6,
      lessons: 9,
    },
    {
      id: "5",
      title: "Injury Prevention",
      description: "Proper warm-up, cool-down, and injury prevention strategies",
      duration: "40 min",
      difficulty: "Intermediate",
      completed: false,
      rating: 4.8,
      lessons: 7,
    },
    {
      id: "6",
      title: "Mental Health & Fitness",
      description: "The connection between physical activity and mental wellbeing",
      duration: "35 min",
      difficulty: "Beginner",
      completed: false,
      rating: 4.9,
      lessons: 6,
    },
  ]

  const completedModules = learningModules.filter((module) => module.completed).length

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
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Learning Center</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Fitness Education Hub</h2>
          <p className="text-gray-600">Build your knowledge with expert-designed learning modules</p>
        </div>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Modules Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedModules}</div>
              <p className="text-xs text-muted-foreground">of {learningModules.length} modules</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Learning Progress</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round((completedModules / learningModules.length) * 100)}%</div>
              <p className="text-xs text-muted-foreground">Overall completion</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Study Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3.5h</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>
        </div>

        {/* Learning Modules */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningModules.map((module) => (
            <Card key={module.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{module.title}</CardTitle>
                    <CardDescription className="text-sm">{module.description}</CardDescription>
                  </div>
                  {module.completed && <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>{module.duration}</span>
                    </div>
                    <Badge variant={module.difficulty === "Beginner" ? "secondary" : "outline"}>
                      {module.difficulty}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-gray-500" />
                      <span>{module.lessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{module.rating}</span>
                    </div>
                  </div>

                  <Button className="w-full" variant={module.completed ? "outline" : "default"}>
                    {module.completed ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Review Module
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Start Learning
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
