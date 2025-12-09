"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarIcon, Clock, MapPin, Sparkles, AlertTriangle, Plus, Users, Download } from "lucide-react"
import { cn } from "@/lib/utils"

type EventType = "school" | "social" | "holiday" | "sports" | "appointment" | "ai-suggestion"

interface CalendarEvent {
  id: string
  title: string
  date: Date
  startTime?: string
  endTime?: string
  location?: string
  type: EventType
  assignedTo: string[]
  isAllDay?: boolean
  isAISuggestion?: boolean
  description?: string
}

interface FamilyMember {
  id: string
  name: string
  avatar: string
  color: string
}

const familyMembers: FamilyMember[] = [
  { id: "dad", name: "Dad", avatar: "/parent-avatar.jpg", color: "bg-blue-500" },
  { id: "mom", name: "Mom", avatar: "/parent-avatar.jpg", color: "bg-purple-500" },
  { id: "leo", name: "Leo", avatar: "/boy-avatar.jpg", color: "bg-green-500" },
]

const mockEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Soccer Practice",
    date: new Date(2024, 9, 17),
    startTime: "4:00 PM",
    endTime: "5:30 PM",
    location: "Lincoln Park Field",
    type: "sports",
    assignedTo: ["leo"],
  },
  {
    id: "2",
    title: "Grandma Visiting",
    date: new Date(2024, 9, 20),
    type: "social",
    assignedTo: ["dad", "mom", "leo"],
    isAllDay: true,
  },
  {
    id: "3",
    title: "Halloween",
    date: new Date(2024, 9, 31),
    type: "holiday",
    assignedTo: ["dad", "mom", "leo"],
    isAllDay: true,
  },
  {
    id: "4",
    title: "Piano Lesson",
    date: new Date(2024, 9, 17),
    startTime: "4:30 PM",
    endTime: "5:30 PM",
    location: "Music Academy",
    type: "appointment",
    assignedTo: ["leo"],
  },
  {
    id: "5",
    title: "AI Suggested: Plan Dinner",
    date: new Date(2024, 9, 18),
    startTime: "6:00 PM",
    type: "ai-suggestion",
    assignedTo: ["dad", "mom"],
    isAISuggestion: true,
    description: "Based on your schedule, this would be a good time to have dinner with the Millers",
  },
  {
    id: "6",
    title: "Parent-Teacher Conference",
    date: new Date(2024, 9, 22),
    startTime: "3:00 PM",
    endTime: "3:30 PM",
    location: "Lincoln Elementary",
    type: "school",
    assignedTo: ["dad", "mom"],
  },
]

const eventTypeConfig = {
  school: { color: "bg-blue-500", textColor: "text-blue-700", borderColor: "border-blue-200", label: "School" },
  social: { color: "bg-green-500", textColor: "text-green-700", borderColor: "border-green-200", label: "Social" },
  holiday: { color: "bg-amber-500", textColor: "text-amber-700", borderColor: "border-amber-200", label: "Holiday" },
  sports: { color: "bg-orange-500", textColor: "text-orange-700", borderColor: "border-orange-200", label: "Sports" },
  appointment: {
    color: "bg-purple-500",
    textColor: "text-purple-700",
    borderColor: "border-purple-200",
    label: "Appointment",
  },
  "ai-suggestion": {
    color: "bg-zinc-400",
    textColor: "text-zinc-700",
    borderColor: "border-zinc-300",
    label: "AI Suggestion",
  },
}

export default function CalendarPage() {
  const [date, setDate] = useState<Date>(new Date(2024, 9, 15))
  const [selectedMembers, setSelectedMembers] = useState<string[]>(["dad", "mom", "leo"])
  const [view, setView] = useState<"month" | "week" | "day">("month")
  const [isAddEventOpen, setIsAddEventOpen] = useState(false)
  const [naturalLanguageInput, setNaturalLanguageInput] = useState("")
  const [newEvent, setNewEvent] = useState<Partial<CalendarEvent>>({
    title: "",
    date: new Date(),
    startTime: "",
    endTime: "",
    location: "",
    type: "social",
    assignedTo: [],
  })

  const filteredEvents = mockEvents.filter((event) => event.assignedTo.some((id) => selectedMembers.includes(id)))

  const toggleMember = (memberId: string) => {
    setSelectedMembers((prev) => (prev.includes(memberId) ? prev.filter((id) => id !== memberId) : [...prev, memberId]))
  }

  const getEventsForDate = (date: Date) => {
    return filteredEvents.filter((event) => event.date.toDateString() === date.toDateString())
  }

  const upcomingEvents = filteredEvents
    .filter((event) => event.date >= new Date(2024, 9, 15))
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5)

  const hasConflict = mockEvents.some(
    (event) => event.date.toDateString() === new Date(2024, 9, 17).toDateString() && event.assignedTo.includes("leo"),
  )

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col gap-6 p-6 lg:flex-row">
      {/* Main Calendar Section */}
      <div className="flex-1 space-y-4">
        {/* Header with Family Member Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Calendar</h1>
            <p className="text-sm text-muted-foreground">Your family's schedule at a glance</p>
          </div>

          <div className="flex items-center gap-2">
            {familyMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => toggleMember(member.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-sm font-medium transition-all",
                  selectedMembers.includes(member.id)
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300",
                )}
              >
                <Avatar className="size-5">
                  <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                  <AvatarFallback>{member.name[0]}</AvatarFallback>
                </Avatar>
                <span>{member.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* View Toggle */}
        <Tabs value={view} onValueChange={(v) => setView(v as typeof view)} className="w-full">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="month">Month</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="day">Day</TabsTrigger>
            </TabsList>

            <Dialog open={isAddEventOpen} onOpenChange={setIsAddEventOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 size-4" />
                  Add Event
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Event</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                  {/* Natural Language Input */}
                  <div className="space-y-2">
                    <Label>Quick Add (Natural Language)</Label>
                    <Textarea
                      placeholder="Type like: 'Dinner with the Millers next Friday at 7pm'"
                      value={naturalLanguageInput}
                      onChange={(e) => setNaturalLanguageInput(e.target.value)}
                      className="min-h-[80px]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Try: "Soccer practice Tuesday 4pm" or "Dentist appointment next Monday at 2pm"
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-muted-foreground">Or fill manually</span>
                    </div>
                  </div>

                  {/* Standard Fields */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 sm:col-span-2">
                      <Label>Event Title</Label>
                      <Input placeholder="e.g., Soccer Practice" />
                    </div>

                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input type="date" />
                    </div>

                    <div className="space-y-2">
                      <Label>Event Type</Label>
                      <select className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950">
                        <option value="school">School</option>
                        <option value="social">Social</option>
                        <option value="sports">Sports</option>
                        <option value="appointment">Appointment</option>
                        <option value="holiday">Holiday</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label>Start Time</Label>
                      <Input type="time" />
                    </div>

                    <div className="space-y-2">
                      <Label>End Time</Label>
                      <Input type="time" />
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <Label>Location</Label>
                      <Input placeholder="e.g., Lincoln Park Field" />
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <Label>Who is this for?</Label>
                      <div className="flex gap-2">
                        {familyMembers.map((member) => (
                          <button
                            key={member.id}
                            className="flex items-center gap-2 rounded-lg border-2 border-zinc-200 px-3 py-2 text-sm hover:border-zinc-900"
                          >
                            <Avatar className="size-6">
                              <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                              <AvatarFallback>{member.name[0]}</AvatarFallback>
                            </Avatar>
                            <span>{member.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddEventOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setIsAddEventOpen(false)}>Create Event</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Month View */}
          <TabsContent value="month" className="mt-4 space-y-4">
            <Card className="border-zinc-200">
              <CardContent className="p-6">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(newDate) => newDate && setDate(newDate)}
                  className="rounded-md"
                  components={{
                    DayButton: ({ day, ...props }) => {
                      const dayEvents = getEventsForDate(day.date)
                      return (
                        <div className="relative">
                          <button {...props} className={cn(props.className, "relative")}>
                            {day.date.getDate()}
                          </button>
                          {dayEvents.length > 0 && (
                            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-0.5">
                              {dayEvents.slice(0, 3).map((event, i) => (
                                <div key={i} className={cn("size-1 rounded-full", eventTypeConfig[event.type].color)} />
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    },
                  }}
                />

                {/* Events for Selected Date */}
                {getEventsForDate(date).length > 0 && (
                  <div className="mt-6 space-y-2 border-t pt-4">
                    <h3 className="font-semibold text-sm text-zinc-900">
                      Events for {date.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                    </h3>
                    <div className="space-y-2">
                      {getEventsForDate(date).map((event) => (
                        <div
                          key={event.id}
                          className={cn(
                            "flex items-start gap-3 rounded-lg border-l-4 bg-white p-3",
                            event.isAISuggestion
                              ? "border-dashed border-zinc-300"
                              : eventTypeConfig[event.type].borderColor,
                          )}
                        >
                          {event.isAISuggestion && <Sparkles className="mt-0.5 size-4 text-zinc-400" />}
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-sm">{event.title}</h4>
                              <Badge variant="secondary" className="text-xs">
                                {eventTypeConfig[event.type].label}
                              </Badge>
                            </div>
                            {event.startTime && (
                              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="size-3" />
                                {event.startTime} - {event.endTime}
                              </p>
                            )}
                            {event.location && (
                              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="size-3" />
                                {event.location}
                              </p>
                            )}
                          </div>
                          <div className="flex -space-x-2">
                            {event.assignedTo.map((id) => {
                              const member = familyMembers.find((m) => m.id === id)
                              return member ? (
                                <Avatar key={id} className="size-6 border-2 border-white">
                                  <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                                  <AvatarFallback>{member.name[0]}</AvatarFallback>
                                </Avatar>
                              ) : null
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="week" className="mt-4">
            <Card className="border-zinc-200">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Week view coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="day" className="mt-4">
            <Card className="border-zinc-200">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Day view coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Right Sidebar - Calendar Intelligence */}
      <div className="w-full space-y-4 lg:w-96">
        {/* Coming Up */}
        <Card className="border-zinc-200">
          <CardHeader>
            <CardTitle className="text-base">Coming Up</CardTitle>
            <CardDescription>Next 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="text-sm font-semibold text-zinc-900">{event.date.getDate()}</div>
                      <div className="text-xs text-muted-foreground">
                        {event.date.toLocaleDateString("en-US", { month: "short" })}
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-sm">{event.title}</h4>
                        {event.isAISuggestion && <Sparkles className="size-3 text-zinc-400" />}
                      </div>
                      {event.startTime && <p className="text-xs text-muted-foreground">{event.startTime}</p>}
                      <div
                        className={cn(
                          "inline-block rounded px-1.5 py-0.5 text-xs font-medium",
                          eventTypeConfig[event.type].color,
                          "text-white",
                        )}
                      >
                        {eventTypeConfig[event.type].label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="border-zinc-200">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-zinc-400" />
              <CardTitle className="text-base">AI Insights</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Import Holidays */}
            <div className="rounded-lg border border-zinc-200 bg-blue-50/50 p-3">
              <div className="mb-2 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Download className="size-4 text-blue-600" />
                  <h4 className="font-medium text-sm text-blue-900">Import Holidays</h4>
                </div>
              </div>
              <p className="mb-3 text-xs text-blue-800">Import local school holidays for San Francisco?</p>
              <Button size="sm" className="w-full bg-transparent" variant="outline">
                Import Calendar
              </Button>
            </div>

            {/* Birthday Radar */}
            <div className="rounded-lg border border-zinc-200 bg-purple-50/50 p-3">
              <div className="mb-2 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-purple-600" />
                  <h4 className="font-medium text-sm text-purple-900">Birthday Radar</h4>
                </div>
              </div>
              <p className="mb-3 text-xs text-purple-800">
                Uncle Mike's Birthday is in 3 days (Oct 18th). Send a reminder?
              </p>
              <Button size="sm" className="w-full bg-transparent" variant="outline">
                Set Reminder
              </Button>
            </div>

            {/* Conflict Alert */}
            {hasConflict && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                <div className="mb-2 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="size-4 text-amber-600" />
                    <h4 className="font-medium text-sm text-amber-900">Conflict Detected</h4>
                  </div>
                </div>
                <p className="mb-3 text-xs text-amber-800">
                  Soccer Practice overlaps with Piano Lesson on Tuesday, Oct 17th.
                </p>
                <Button size="sm" className="w-full bg-transparent" variant="outline">
                  Resolve Conflict
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="border-zinc-200">
          <CardHeader>
            <CardTitle className="text-base">Connected Calendars</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-zinc-200 p-3">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-md bg-blue-100">
                  <CalendarIcon className="size-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Google Calendar</p>
                  <p className="text-xs text-muted-foreground">Last synced 2m ago</p>
                </div>
              </div>
              <Badge variant="secondary" className="text-xs">
                Syncing...
              </Badge>
            </div>

            <Button variant="outline" className="w-full bg-transparent" size="sm">
              <Plus className="mr-2 size-4" />
              Connect Calendar
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
