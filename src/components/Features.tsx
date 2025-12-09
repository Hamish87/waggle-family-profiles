"use client"

import { Calendar, ShoppingCart, Brain, Gamepad2, MapPin, DollarSign } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ImageWithFallback } from "./figma/ImageWithFallback"

export function Features() {
  const features = [
    {
      icon: Calendar,
      title: "Logistics Engine",
      subtitle: "Calendar & Tasks with Natural Language",
      description: 'Say "Make sure we mow the lawn this weekend and assign that to Dad"—the AI creates the task, sets the deadline, and notifies the right person. It understands context and consequences, not just dates.',
      highlights: [
        "Natural language command center (voice or text)",
        "Proactive lifecycle event management",
        "Automatic birthday reminders with gift planning",
        "Smart deadline extraction and assignment",
      ],
      badgeColor: "bg-teal-100 text-teal-800",
      dotColor: "bg-teal-100",
      dotInnerColor: "bg-teal-600",
    },
    {
      icon: ShoppingCart,
      title: "Consumption",
      subtitle: "Shopping & Meal Planning on Autopilot",
      description: "Automated weekly meal schedules that respect your family's eating patterns. The AI checks your virtual pantry and only adds missing ingredients to the shopping list.",
      highlights: [
        "Predictive meal planning based on history",
        "Smart pantry inventory tracking",
        "Waste reduction alerts for expiring items",
        "Recipe integration with smart ingredient detection",
      ],
      badgeColor: "bg-rose-100 text-rose-800",
      dotColor: "bg-rose-100",
      dotInnerColor: "bg-rose-600",
    },
    {
      icon: Brain,
      title: "The AI Advisor",
      subtitle: "Parenting Copilot with Context",
      description: 'Ask "How do I get my 6-year-old to clean his room?" and get advice tailored to YOUR child. The Advisor references your actual family data and suggests strategies that align with what works.',
      highlights: [
        "Fine-tuned on reputable parenting frameworks",
        "Data-driven insights from your family's history",
        "Personalized guidance for each child",
        "Continuous learning from your interactions",
      ],
      badgeColor: "bg-stone-100 text-stone-800",
      dotColor: "bg-stone-100",
      dotInnerColor: "bg-stone-600",
    },
    {
      icon: Gamepad2,
      title: "Gamification & Rewards",
      subtitle: "Kids Mode with Dynamic Economy",
      description: "Task completion earns virtual currency in the Rewards Shop. The AI acts as a central bank, analyzing completion rates and suggesting incentive adjustments to motivate kids.",
      highlights: [
        "Virtual currency system (Waggle Coins)",
        "AI-powered incentive optimization",
        "Market correction suggestions for ignored chores",
        "Customizable rewards catalog",
      ],
      badgeColor: "bg-teal-100 text-teal-800",
      dotColor: "bg-teal-100",
      dotInnerColor: "bg-teal-600",
    },
    {
      icon: MapPin,
      title: "Safety & Privacy",
      subtitle: "Intelligent Location with Ghost Mode",
      description: "Real-time tracking that learns routine patterns. Only alerts when deviations occur, balancing safety with trust. Privacy-centric design respects your family's boundaries.",
      highlights: [
        "Geo-fencing with pattern recognition",
        "Smart alerts only for unusual behavior",
        "Privacy-first Ghost Mode",
        "Reduced notification fatigue",
      ],
      badgeColor: "bg-rose-100 text-rose-800",
      dotColor: "bg-rose-100",
      dotInnerColor: "bg-rose-600",
    },
    {
      icon: DollarSign,
      title: "Finance",
      subtitle: "Household CFO with Forecasting",
      description: "Auto-categorization of transactions and forecasting of future liabilities. Get alerts before you overspend based on your family's unique burn rate and recurring bills.",
      highlights: [
        "Automatic transaction categorization",
        "Monthly burn rate calculations",
        "Subscription tracking and optimization",
        "Predictive budget alerts",
      ],
      badgeColor: "bg-teal-100 text-teal-800",
      dotColor: "bg-teal-100",
      dotInnerColor: "bg-teal-600",
    },
  ]

  return (
    <div id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-rose-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-6 text-stone-900 font-bold">
            Every feature, powered by AI
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Replace your fragmented tool stack with one intelligent system that handles 
            logistics, consumption, parenting guidance, rewards, safety, and finances.
          </p>
        </div>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <Badge className={`inline-flex items-center gap-2 px-4 py-2 ${feature.badgeColor} hover:${feature.badgeColor} mb-4`}>
                  <feature.icon className="w-4 h-4" />
                  <span className="text-sm">{feature.title}</span>
                </Badge>
                <h3 className="text-3xl mb-4 text-stone-900 font-bold">{feature.subtitle}</h3>
                <p className="text-lg text-stone-600 mb-6 leading-relaxed">{feature.description}</p>
                <ul className="space-y-3">
                  {feature.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full ${feature.dotColor} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <div className={`w-2 h-2 rounded-full ${feature.dotInnerColor}`} />
                      </div>
                      <span className="text-stone-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="rounded-2xl overflow-hidden shadow-xl border border-stone-200">
                  <ImageWithFallback
                    src={
                      index === 1 
                        ? "https://images.unsplash.com/photo-1678108429557-546cf9a84c35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbml6ZWQlMjBraXRjaGVufGVufDF8fHx8MTc2NTI3NzM1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        : index === 2
                        ? "https://images.unsplash.com/photo-1758962036809-76da1a786d6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJlbnQlMjBjaGlsZCUyMHBsYW5uaW5nfGVufDF8fHx8MTc2NTI3NzM1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        : "https://images.unsplash.com/photo-1650682009477-52fd77302b78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NTI1ODk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    }
                    alt={feature.title}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
