"use client"

import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTA() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-4xl lg:text-5xl mb-6 font-bold">
          Ready to eliminate your mental load?
        </h2>
        <p className="text-xl text-teal-50 mb-8 max-w-2xl mx-auto leading-relaxed">
          Join thousands of families who have reclaimed their time and eliminated the mental load. 
          Start your journey to effortless family management today.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button asChild size="lg" className="px-8 py-4 bg-white text-teal-600 hover:bg-stone-50 transition-colors">
            <Link href="/register">
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-8 py-4 bg-teal-600 text-white border-2 border-white hover:bg-teal-700 transition-colors">
            <Link href="/login">
              Login to Your Account
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex items-center gap-3 text-teal-50">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-3 text-teal-50">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>14-day free trial</span>
          </div>
          <div className="flex items-center gap-3 text-teal-50">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </div>
  )
}
