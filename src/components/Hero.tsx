"use client"

import { ArrowRight, CheckCircle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ImageWithFallback } from "./figma/ImageWithFallback"

export function Hero() {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 text-teal-800 hover:bg-teal-100 mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">The AI-Native Family Operating System</span>
            </Badge>
            
            <h1 className="text-5xl lg:text-6xl mb-6 text-stone-900 font-bold leading-tight">
              Eliminate the mental load of family management
            </h1>
            
            <p className="text-xl text-stone-600 mb-8 max-w-2xl leading-relaxed">
              Eliminate the mental load. Waggle consolidates calendar, tasks, shopping, budgeting, messaging, 
              and location into one AI-powered Family OS—reducing parent logistics time by 80%.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button asChild size="lg" className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 text-base">
                <Link href="/register">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 py-4 text-base border-stone-300 hover:border-stone-400">
                <Link href="/login">
                  Login to Your Account
                </Link>
              </Button>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-stone-700">
                <CheckCircle className="w-5 h-5 text-teal-600" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700">
                <CheckCircle className="w-5 h-5 text-teal-600" />
                <span>Privacy-first AI that learns your family's unique needs</span>
              </div>
              <div className="flex items-center gap-2 text-stone-700">
                <CheckCircle className="w-5 h-5 text-teal-600" />
                <span>Trusted by dual-income families worldwide</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1513807016779-d51c0c026263?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMGhvbWV8ZW58MXx8fHwxNzY1MjIzMTc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Happy family using Waggle"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-stone-200">
              <div className="text-3xl font-bold text-teal-600 mb-1">80%</div>
              <div className="text-sm text-stone-600">Time saved on logistics</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
