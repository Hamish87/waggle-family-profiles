"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

type BillingCycle = "monthly" | "yearly"

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly")
  const { toast } = useToast()

  const handleSubscribe = (plan: string) => {
    // Mock checkout - replace with real Stripe checkout when ready
    toast({
      title: "Demo Mode",
      description: `You selected the ${plan} plan. Stripe integration coming soon!`,
    })
  }

  const plans = [
    {
      name: "Free",
      description: "Perfect for trying out Waggle",
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: ["Up to 3 family members", "Basic task management", "Points system", "5 custom rewards"],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Family",
      description: "Everything families need",
      monthlyPrice: 9.99,
      yearlyPrice: 99,
      features: [
        "Up to 8 family members",
        "Advanced task management",
        "Routines & schedules",
        "Unlimited rewards",
        "Budget tracking",
        "Priority support",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Pro",
      description: "For power users",
      monthlyPrice: 19.99,
      yearlyPrice: 199,
      features: [
        "Unlimited family members",
        "Everything in Family",
        "Advanced analytics",
        "Custom integrations",
        "API access",
        "Dedicated support",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold">Choose Your Plan</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start with a 14-day free trial. No credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className={billingCycle === "monthly" ? "font-medium" : "text-muted-foreground"}>Monthly</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
              className="relative h-8 w-14"
            >
              <div
                className={`absolute h-6 w-6 rounded-full bg-primary transition-all ${
                  billingCycle === "yearly" ? "right-1" : "left-1"
                }`}
              />
            </Button>
            <span className={billingCycle === "yearly" ? "font-medium" : "text-muted-foreground"}>
              Yearly <Badge className="ml-1">Save 17%</Badge>
            </span>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {plans.map((plan) => {
            const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice
            return (
              <Card key={plan.name} className={`relative ${plan.popular ? "border-primary shadow-lg scale-105" : ""}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <Badge className="bg-primary">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">${price}</span>
                    {price > 0 && (
                      <span className="text-muted-foreground">/{billingCycle === "monthly" ? "mo" : "yr"}</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                    onClick={() => handleSubscribe(plan.name)}
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
