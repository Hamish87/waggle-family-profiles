"use client"

import { Calendar, ListTodo, ShoppingCart, DollarSign, MessageSquare, MapPin, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export function Problem() {
  const apps = [
    { icon: Calendar, label: "Calendar" },
    { icon: ListTodo, label: "To-Do List" },
    { icon: ShoppingCart, label: "Grocery App" },
    { icon: DollarSign, label: "Budgeting" },
    { icon: MessageSquare, label: "Messaging" },
    { icon: MapPin, label: "Location Tracker" },
  ]

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-rose-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 text-rose-800 hover:bg-rose-100 mb-6">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">The Mental Load Problem</span>
          </Badge>
          <h2 className="text-4xl lg:text-5xl mb-6 text-stone-900 font-bold">
            Stop juggling 5-7 different apps
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Modern families waste hours every week manually syncing information between fragmented tools. 
            This creates invisible, exhausting labor—the mental load of constantly coordinating between brains and apps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl mb-6 text-stone-900 font-semibold">The old way: Fragmented chaos</h3>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {apps.map((app, index) => (
                <Card key={index} className="bg-white border-stone-200">
                  <CardContent className="p-4 flex flex-col items-center gap-2">
                    <app.icon className="w-8 h-8 text-stone-400" />
                    <span className="text-xs text-stone-600 text-center">{app.label}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
              <p className="text-sm text-rose-800">
                Result: Information scattered everywhere, constant context switching, and endless manual data entry.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl mb-6 text-stone-900 font-semibold">The Waggle way: Unified intelligence</h3>
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-8 rounded-2xl text-white shadow-xl">
              <div className="text-4xl mb-4">🐝</div>
              <h4 className="text-2xl mb-3 font-bold">Waggle Family OS</h4>
              <p className="mb-6 text-teal-50 leading-relaxed">
                One AI-powered platform that consolidates all your family verticals: calendar, tasks, 
                shopping, budgeting, messaging, and location—all in one place.
              </p>
              <div className="bg-white/20 backdrop-blur p-4 rounded-lg">
                <p className="text-sm leading-relaxed">
                  ✨ AI parses school newsletters automatically
                  <br />
                  ✨ Generates meal plans based on dietary preferences
                  <br />
                  ✨ Coordinates schedules with zero manual input
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
