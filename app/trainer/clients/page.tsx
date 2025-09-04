import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Users, TrendingUp, Calendar, Plus } from "lucide-react"
import Link from "next/link"

export default async function TrainerClientsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile and verify trainer role
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (profile?.role !== "trainer") {
    redirect("/dashboard")
  }

  // Mock client data (in a real app, you'd have a clients table)
  const mockClients = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      fitness_level: "intermediate",
      last_workout: "2024-01-15",
      total_workouts: 24,
      progress: "excellent",
    },
    {
      id: "2",
      name: "Mike Chen",
      email: "mike@example.com",
      fitness_level: "beginner",
      last_workout: "2024-01-14",
      total_workouts: 8,
      progress: "good",
    },
    {
      id: "3",
      name: "Emma Davis",
      email: "emma@example.com",
      fitness_level: "advanced",
      last_workout: "2024-01-16",
      total_workouts: 45,
      progress: "excellent",
    },
  ]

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
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Client Management</h1>
            </div>
          </div>
          <Button asChild>
            <Link href="/trainer/clients/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Client
            </Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Clients</h2>
          <p className="text-gray-600">Monitor and support your clients' fitness journeys</p>
        </div>

        {/* Client Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockClients.length}</div>
              <p className="text-xs text-muted-foreground">Active clients</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week's Sessions</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">Scheduled sessions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Client Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92%</div>
              <p className="text-xs text-muted-foreground">Meeting goals</p>
            </CardContent>
          </Card>
        </div>

        {/* Client List */}
        <div className="grid gap-6">
          {mockClients.map((client) => (
            <Card key={client.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{client.name}</CardTitle>
                    <CardDescription className="mt-1">{client.email}</CardDescription>
                  </div>
                  <Badge
                    variant={
                      client.progress === "excellent" ? "default" : client.progress === "good" ? "secondary" : "outline"
                    }
                  >
                    {client.progress}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-gray-500">Fitness Level:</span>
                    <p className="font-medium capitalize">{client.fitness_level}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Total Workouts:</span>
                    <p className="font-medium">{client.total_workouts}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Workout:</span>
                    <p className="font-medium">{new Date(client.last_workout).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <p className="font-medium text-green-600">Active</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    View Progress
                  </Button>
                  <Button size="sm" variant="outline">
                    Create Plan
                  </Button>
                  <Button size="sm" variant="outline">
                    Message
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
