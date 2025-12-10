import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Brain, Calendar, Bell } from "lucide-react"

export default function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Understanding",
      description: "Just type naturally and let AI understand your reminders",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Get reminded at the perfect time with intelligent scheduling",
    },
    {
      icon: Calendar,
      title: "Beautiful Calendar",
      description: "Visualize all your tasks and events in one place",
    },
    {
      icon: Zap,
      title: "Quick Suggestions",
      description: "Smart suggestions based on your habits and patterns",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">SmartDaily</h1>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="space-y-6">
          <h2 className="text-5xl font-bold text-balance text-foreground">Never Forget Anything Again</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            SmartDaily uses AI to understand your reminders naturally. Type or speak, and let intelligence handle the
            rest.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                <Zap className="w-4 h-4" />
                Get Started Free
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              See Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Why SmartDaily?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="card-hover">
                <CardHeader>
                  <Icon className="w-8 h-8 text-primary mb-2" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Ready to get organized?</CardTitle>
            <CardDescription>Join thousands of productive users</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Link href="/signup">
              <Button size="lg">Create Your Free Account</Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>SmartDaily - Your AI Reminder Assistant</p>
        </div>
      </footer>
    </main>
  )
}
