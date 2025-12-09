"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Maximize2, AlertCircle, Navigation } from "lucide-react"

// Mock family member data
const familyMembers = [
  {
    id: "dad",
    name: "Dad",
    status: "Driving Home",
    avatar: "/parent-avatar.jpg",
    lastUpdate: "2 mins ago",
    location: "Main St & 5th Ave",
    speed: "35 mph",
  },
  {
    id: "mom",
    name: "Mom",
    status: "At Work",
    avatar: "/parent-avatar.jpg",
    lastUpdate: "5 mins ago",
    location: "Downtown Office",
    speed: "0 mph",
  },
  {
    id: "leo",
    name: "Leo",
    status: "At Soccer",
    avatar: "/boy-avatar.jpg",
    lastUpdate: "Just now",
    location: "Community Sports Center",
    speed: "0 mph",
  },
  {
    id: "emma",
    name: "Emma",
    status: "At Home",
    avatar: "/girl-avatar.jpg",
    lastUpdate: "1 min ago",
    location: "Home",
    speed: "0 mph",
  },
]

export default function MapPage() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null)

  const handleCenterOnMember = (memberId: string) => {
    setSelectedMember(memberId)
  }

  const handleRecenterMap = () => {
    setSelectedMember(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Family Map</h1>
          <p className="text-sm text-muted-foreground">See where everyone is in real-time</p>
        </div>
        <Button onClick={handleRecenterMap} variant="outline" size="sm">
          <Maximize2 className="mr-2 h-4 w-4" />
          Recenter
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map Container - Mockup */}
        <Card className="border-zinc-200 bg-white shadow-sm dark:border-zinc-800 lg:col-span-2">
          <CardContent className="p-0">
            <div className="relative h-[500px] w-full overflow-hidden rounded-lg bg-gradient-to-br from-blue-50 to-teal-50 dark:from-zinc-900 dark:to-zinc-800">
              {/* Mockup map background */}
              <img
                src="/world-map-vintage.png"
                alt="Map background"
                className="h-full w-full object-cover opacity-20"
              />

              {/* Member avatars overlaid on map */}
              <div className="absolute inset-0">
                {familyMembers.map((member, index) => {
                  // Simple positioning for mockup
                  const positions = [
                    { top: "40%", left: "50%" },
                    { top: "30%", left: "60%" },
                    { top: "55%", left: "40%" },
                    { top: "60%", left: "70%" },
                  ]

                  return (
                    <button
                      key={member.id}
                      onClick={() => handleCenterOnMember(member.id)}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110 ${
                        selectedMember === member.id ? "scale-125 ring-4 ring-primary" : ""
                      }`}
                      style={positions[index]}
                    >
                      <Avatar className="h-12 w-12 ring-2 ring-white shadow-lg">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-primary text-white">{member.name[0]}</AvatarFallback>
                      </Avatar>
                      {/* Pulse animation for active member */}
                      <span className="absolute inset-0 -z-10 h-12 w-12 animate-ping rounded-full bg-primary/30"></span>
                    </button>
                  )
                })}
              </div>

              {/* Mockup indicator */}
              <div className="absolute bottom-4 right-4 rounded-lg bg-white/90 px-3 py-2 text-xs text-muted-foreground shadow backdrop-blur">
                Map Preview - Connect Mapbox in production
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Family Members List */}
        <Card className="border-zinc-200 bg-white shadow-sm dark:border-zinc-800">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Family Members</CardTitle>
            <CardDescription>Click to track location</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {familyMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => handleCenterOnMember(member.id)}
                className={`flex w-full items-center justify-between rounded-lg border p-3 text-left transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900 ${
                  selectedMember === member.id ? "border-primary bg-primary/5" : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 ring-2 ring-white">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/10 text-primary">{member.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {member.location}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="mb-1 text-xs">
                    {member.status}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {member.lastUpdate}
                  </div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-zinc-200 bg-white shadow-sm dark:border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Geofence Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">2 zones active</span>
              </div>
              <Button variant="ghost" size="sm">
                Manage
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-zinc-200 bg-white shadow-sm dark:border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Location History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Last 7 days available</span>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-zinc-200 bg-white shadow-sm dark:border-zinc-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">SOS Emergency</CardTitle>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="destructive" size="sm">
              <AlertCircle className="mr-2 h-4 w-4" />
              Test Emergency Alert
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
