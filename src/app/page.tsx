"use client"

import { Navigation } from "@/components/Navigation"
import { Hero } from "@/components/Hero"
import { Problem } from "@/components/Problem"
import { AIEngine } from "@/components/AIEngine"
import { Features } from "@/components/Features"
import { CTA } from "@/components/CTA"
import { Footer } from "@/components/Footer"

export default function WaggleLanding() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Problem />
      <AIEngine />
      <Features />
      <CTA />
      <Footer />
    </div>
  )
}
