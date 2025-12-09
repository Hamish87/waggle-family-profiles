"use client"

import { Brain, Zap, Target, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AIEngine() {
  const capabilities = [
    {
      icon: Brain,
      title: "Natural Language Processing",
      description: "Understands context, intent, and family dynamics from everyday conversations",
      example: '"Remind me to pack lunches tomorrow" → Creates recurring task, sets reminder, adds to calendar'
    },
    {
      icon: Target,
      title: "Predictive Intelligence",
      description: "Learns your family patterns to anticipate needs before they become urgent",
      example: "Notices low milk usage → Automatically adjusts grocery list → Prevents last-minute store runs"
    },
    {
      icon: Zap,
      title: "Automated Workflows",
      description: "Connects disparate family activities into seamless, intelligent automation",
      example: "Soccer practice scheduled → Weather check → Gear reminder → Carpool coordination → All automatic"
    }
  ]

  return (
    <div id="ai-engine" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 text-teal-800 hover:bg-teal-100 mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">AI Technology</span>
          </Badge>
          <h2 className="text-4xl lg:text-5xl mb-6 text-stone-900 font-bold">
            The brain behind your family's harmony
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Our AI doesn't just store information—it understands your family's unique patterns, 
            anticipates needs, and orchestrates seamless coordination across all aspects of family life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {capabilities.map((capability, index) => (
            <Card key={index} className="border-stone-200 hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <capability.icon className="w-6 h-6 text-teal-600" />
                </div>
                <CardTitle className="text-xl text-stone-900">{capability.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-stone-600 mb-4 leading-relaxed">{capability.description}</p>
                <div className="bg-rose-50 p-3 rounded-lg border-l-4 border-teal-500">
                  <p className="text-sm text-stone-700 italic">{capability.example}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Privacy-First AI That Learns
          </h3>
          <p className="text-xl text-teal-50 mb-6 max-w-3xl mx-auto leading-relaxed">
            Your family data stays secure and private while our AI learns your unique patterns. 
            No generic solutions—just intelligent automation tailored to how your family actually lives.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="text-teal-100">Data Privacy</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-teal-100">Learning & Adapting</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">0</div>
              <div className="text-teal-100">Manual Configuration</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
