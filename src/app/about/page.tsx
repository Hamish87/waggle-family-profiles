import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Sparkles, Target, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Family First",
      description: "Everything we build is designed to strengthen family bonds and make life easier for parents and children alike."
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "Your family's data is sacred. We use enterprise-grade security to keep your information safe and private."
    },
    {
      icon: Sparkles,
      title: "AI-Powered",
      description: "Smart automation that learns your family's patterns and helps you stay organized without the overwhelm."
    },
    {
      icon: Zap,
      title: "Simple & Intuitive",
      description: "Technology should be invisible. We create tools that work seamlessly in the background of your busy life."
    }
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      bio: "Former Google PM and mom of 3. Built Waggle after struggling to keep her own family organized.",
      avatar: "/parent-avatar.jpg"
    },
    {
      name: "Mike Chen",
      role: "CTO",
      bio: "Ex-Apple engineer specializing in AI and family-safe technology. Dad of twin toddlers.",
      avatar: "/parent-avatar.jpg"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto max-w-6xl px-4 py-16">
        <div className="text-center space-y-6 mb-16">
          <Badge variant="secondary" className="bg-teal-100 text-teal-700">
            About Waggle
          </Badge>
          <h1 className="text-5xl font-bold tracking-tight text-stone-900">
            Built by Parents,
            <br />
            <span className="text-teal-600">For Families</span>
          </h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Waggle was born from the chaos of modern family life. We believe technology should bring families together, not pull them apart.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16 border-teal-200 bg-teal-50/50">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-teal-900">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg text-teal-800 max-w-4xl mx-auto">
              To create the world's most intuitive family operating system that helps parents stay organized, 
              kids stay engaged, and families stay connected—all while protecting what matters most: your privacy and your time together.
            </p>
          </CardContent>
        </Card>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-stone-900">What We Believe</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-stone-200 hover:border-teal-300 transition-colors">
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100">
                      <Icon className="h-6 w-6 text-teal-600" />
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-stone-600 text-center">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-stone-900">Meet the Team</h2>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="border-stone-200">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{member.name[0]}</span>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-teal-600 font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-stone-600 text-center">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mb-16">
          <Card className="border-stone-200 bg-stone-50">
            <CardContent className="py-8">
              <div className="grid gap-8 md:grid-cols-3 text-center">
                <div>
                  <div className="text-3xl font-bold text-teal-600 mb-2">10,000+</div>
                  <div className="text-stone-600">Families Organized</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600 mb-2">500,000+</div>
                  <div className="text-stone-600">Tasks Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600 mb-2">99.9%</div>
                  <div className="text-stone-600">Uptime</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4 text-stone-900">Ready to Get Started?</h2>
          <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto">
            Join thousands of families who have already simplified their lives with Waggle.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-teal-500 hover:bg-teal-600">
              <Link href="/register">Start Free Trial</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
