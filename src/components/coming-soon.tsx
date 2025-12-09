"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Bell, ArrowRight, Clock } from "lucide-react"
import { useState } from "react"

interface ComingSoonProps {
  title: string
  description: string
  expectedLaunch?: string
  features?: string[]
  showEmailSignup?: boolean
}

export function ComingSoon({ 
  title, 
  description, 
  expectedLaunch = "Coming Soon",
  features = [],
  showEmailSignup = true 
}: ComingSoonProps) {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleEmailSignup = () => {
    if (email) {
      // TODO: Implement email signup logic
      console.log("Email signup:", email)
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="text-center space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            <Clock className="mr-1 h-3 w-3" />
            {expectedLaunch}
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {/* Features Preview */}
        {features.length > 0 && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                What's Coming
              </CardTitle>
              <CardDescription>
                Features we're building for you
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800"
                  >
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Email Signup */}
        {showEmailSignup && (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="text-lg">Get Notified</CardTitle>
              <CardDescription>
                Be the first to know when this feature launches
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!subscribed ? (
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleEmailSignup()
                      }
                    }}
                  />
                  <Button onClick={handleEmailSignup} disabled={!email}>
                    <Bell className="mr-2 h-4 w-4" />
                    Notify Me
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2 text-green-600">
                    <Bell className="h-4 w-4" />
                    <span className="font-medium">You're all set!</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    We'll email you when this feature is ready.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Back to Dashboard */}
        <div className="pt-6">
          <Button variant="outline" asChild>
            <a href="/dashboard">
              <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
              Back to Dashboard
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
