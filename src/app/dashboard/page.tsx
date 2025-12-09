"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Trophy,
  MapPin,
  Plus,
  DollarSign,
  ShoppingCart,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Flame,
  Car,
  Briefcase,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  // Mock data
  const currentTime = "Tuesday, 4:00 PM"
  const nextEvent = {
    title: "Pick up Leo from Soccer",
    time: "in 15 mins",
    location: "Community Sports Center",
  }

  const familyMembers = [
    { name: "Dad", status: "Driving Home", avatar: "/parent-avatar.jpg", icon: Car },
    { name: "Mom", status: "At Work", avatar: "/parent-avatar.jpg", icon: Briefcase },
    { name: "Leo", status: "At Soccer", avatar: "/boy-avatar.jpg", icon: MapPin },
    { name: "Emma", status: "At Home", avatar: "/girl-avatar.jpg", icon: MapPin },
  ]

  const leaderboard = [
    { name: "Leo", points: 500, streak: 7, avatar: "/boy-avatar.jpg" },
    { name: "Emma", points: 480, streak: 5, avatar: "/girl-avatar.jpg" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Good afternoon, Sarah</h1>
        <p className="text-sm text-muted-foreground">{currentTime}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Widget A: The Focus - Large Card (spans 2 columns) */}
        <Card className="border-zinc-200 shadow-sm md:col-span-2 dark:border-zinc-800">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <Badge variant="secondary" className="bg-accent/10 text-accent">
                  Next Up
                </Badge>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">{nextEvent.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{nextEvent.location}</p>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm font-semibold text-accent">{nextEvent.time}</span>
                </div>
                <Button size="sm" className="mt-2">
                  View Directions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20">
                <MapPin className="h-10 w-10 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Widget B: Family Pulse */}
        <Card className="border-zinc-200 shadow-sm md:col-span-2 dark:border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Family Pulse</CardTitle>
            <CardDescription className="text-xs">Real-time locations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {familyMembers.map((member) => {
              const StatusIcon = member.icon
              return (
                <div key={member.name} className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs">{member.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{member.name}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <StatusIcon className="h-3 w-3" />
                      {member.status}
                    </div>
                  </div>
                </div>
              )
            })}
            <Button variant="outline" size="sm" className="mt-2 w-full bg-transparent" asChild>
              <Link href="/dashboard/map">
                <MapPin className="mr-2 h-4 w-4" />
                Open Map
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Widget C: Quick Actions */}
        <Card className="border-zinc-200 shadow-sm md:col-span-2 dark:border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-auto flex-col gap-2 border-zinc-200 py-4 hover:border-primary hover:bg-primary/5 dark:border-zinc-800 bg-transparent"
                asChild
              >
                <Link href="/dashboard/tasks">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Plus className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-xs font-medium">Add Task</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-auto flex-col gap-2 border-zinc-200 py-4 hover:border-primary hover:bg-primary/5 dark:border-zinc-800 bg-transparent"
                asChild
              >
                <Link href="/dashboard/finance">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <DollarSign className="h-5 w-5 text-accent" />
                  </div>
                  <span className="text-xs font-medium">Log Expense</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-auto flex-col gap-2 border-zinc-200 py-4 hover:border-primary hover:bg-primary/5 dark:border-zinc-800 bg-transparent"
                asChild
              >
                <Link href="/dashboard/meals">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <ShoppingCart className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-xs font-medium">Add Grocery</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="h-auto flex-col gap-2 border-zinc-200 py-4 hover:border-destructive hover:bg-destructive/5 dark:border-zinc-800 bg-transparent"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                </div>
                <span className="text-xs font-medium">Send SOS</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Widget D: Gamification Leaderboard */}
        <Card className="border-zinc-200 shadow-sm md:col-span-2 dark:border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Top Performers</CardTitle>
            <CardDescription className="text-xs">This week's stars</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {leaderboard.map((member, index) => (
              <div key={member.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    #{index + 1}
                  </div>
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs">{member.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.points} points</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-accent/10 text-accent">
                  <Flame className="mr-1 h-3 w-3" />
                  {member.streak}d
                </Badge>
              </div>
            ))}
            <Button variant="outline" size="sm" className="mt-2 w-full bg-transparent" asChild>
              <Link href="/dashboard/rewards">
                <Trophy className="mr-2 h-4 w-4" />
                View All Rewards
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Widget E: Coming Soon - AI Features */}
        <Card className="relative overflow-hidden border-zinc-200 shadow-sm md:col-span-2 lg:col-span-4 dark:border-zinc-800">
          <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/5 to-transparent" />
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg font-semibold">Waggle AI is Learning...</CardTitle>
            </div>
            <CardDescription>Upcoming intelligent features to supercharge your family</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Finance AI Advisor", desc: "Smart budget recommendations", progress: 65 },
                { title: "Smart Rewards Budgeting", desc: "Automated point allocation", progress: 45 },
                { title: "AI Notification Center", desc: "Intelligent family updates", progress: 30 },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="space-y-2 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium">{feature.title}</p>
                      <p className="text-xs text-muted-foreground">{feature.desc}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.progress}%
                    </Badge>
                  </div>
                  <Progress value={feature.progress} className="h-1" />
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="mt-4 bg-transparent">
              Notify Me When Ready
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
