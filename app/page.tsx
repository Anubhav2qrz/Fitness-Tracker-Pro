import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Target, TrendingUp, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-full p-2">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">FitTracker Pro</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Transform Your Fitness Journey</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Track workouts, monitor progress, and achieve your fitness goals with our comprehensive sports management
            platform designed for students, trainers, athletes, and fitness enthusiasts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth/sign-up">Start Free Today</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need to Succeed</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive tools to track, analyze, and improve your fitness performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="bg-blue-100 rounded-full p-3">
                  <Activity className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <CardTitle>Workout Tracking</CardTitle>
              <CardDescription>Log exercises, sets, reps, and track your workout intensity</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="bg-green-100 rounded-full p-3">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <CardTitle>Progress Analytics</CardTitle>
              <CardDescription>Visualize your fitness journey with detailed charts and insights</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="bg-purple-100 rounded-full p-3">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
              </div>
              <CardTitle>Goal Setting</CardTitle>
              <CardDescription>Set and track fitness goals with personalized recommendations</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="bg-orange-100 rounded-full p-3">
                  <Users className="h-8 w-8 text-orange-600" />
                </div>
              </div>
              <CardTitle>Role-Based Access</CardTitle>
              <CardDescription>Tailored experience for students, trainers, athletes, and general users</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users already transforming their fitness with FitTracker Pro
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/auth/sign-up">Create Free Account</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2024 FitTracker Pro. Built for Smart India Hackathon 2025.</p>
        </div>
      </footer>
    </div>
  )
}
