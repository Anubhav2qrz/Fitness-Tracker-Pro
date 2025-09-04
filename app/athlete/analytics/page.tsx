import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Award, Target, TrendingUp, Zap } from "lucide-react"
import Link from "next/link"

export default async function AthleteAnalyticsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile and verify athlete role
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (profile?.role !== "athlete") {
    redirect("/dashboard")
  }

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
                <Award className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Performance Analytics</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Athletic Performance Center</h2>
          <p className="text-gray-600">Advanced metrics and insights to optimize your training</p>
        </div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Performance Score</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">+5% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Training Load</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground">TSS this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recovery Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">Good recovery</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Competition Ready</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92%</div>
              <p className="text-xs text-muted-foreground">Peak form</p>
            </CardContent>
          </Card>
        </div>

        {/* Advanced Analytics Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Power Analysis</CardTitle>
              <CardDescription>Track power output and efficiency metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">FTP:</span>
                  <span className="font-medium">285W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">5min Power:</span>
                  <span className="font-medium">320W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">1min Power:</span>
                  <span className="font-medium">450W</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Heart Rate Zones</CardTitle>
              <CardDescription>Training distribution across HR zones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Zone 1:</span>
                  <span className="font-medium">25%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Zone 2:</span>
                  <span className="font-medium">45%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Zone 3-5:</span>
                  <span className="font-medium">30%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Competition Calendar</CardTitle>
              <CardDescription>Upcoming events and preparation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-3">
                  <p className="font-medium text-sm">Regional Championships</p>
                  <p className="text-xs text-gray-500">March 15, 2024</p>
                </div>
                <div className="border-l-4 border-green-500 pl-3">
                  <p className="font-medium text-sm">State Qualifiers</p>
                  <p className="text-xs text-gray-500">April 22, 2024</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Training Periodization</CardTitle>
              <CardDescription>Current training phase and goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Current Phase:</span>
                  <span className="font-medium">Build</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Week:</span>
                  <span className="font-medium">3 of 4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Focus:</span>
                  <span className="font-medium">Threshold</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Nutrition Tracking</CardTitle>
              <CardDescription>Daily intake and performance fuel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Calories:</span>
                  <span className="font-medium">2,850</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Carbs:</span>
                  <span className="font-medium">425g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Protein:</span>
                  <span className="font-medium">142g</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sleep & Recovery</CardTitle>
              <CardDescription>Rest quality and recovery metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Sleep Score:</span>
                  <span className="font-medium">82/100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">HRV:</span>
                  <span className="font-medium">45ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">RHR:</span>
                  <span className="font-medium">42 bpm</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
