"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-rose-200/80 bg-rose-50/80 backdrop-blur-lg">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/images/cb8bacc7-38fd-42d0-8555.jpeg" alt="Waggle Logo" className="h-8 w-auto" />
            <span className="text-xl font-bold text-stone-900">🐝 Waggle</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("features")}
              className="text-sm text-stone-600 hover:text-teal-500 transition-colors"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("ai-engine")}
              className="text-sm text-stone-600 hover:text-teal-500 transition-colors"
            >
              AI Engine
            </button>
            <Link href="/pricing" className="text-sm text-stone-600 hover:text-teal-500 transition-colors">
              Pricing
            </Link>
            <Link href="/login" className="text-sm text-stone-600 hover:text-teal-500 transition-colors">
              Login
            </Link>
            <Button asChild className="bg-teal-500 hover:bg-teal-600 text-white">
              <Link href="/register">Get Started</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-stone-900"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-rose-200 bg-rose-50/95 backdrop-blur-lg">
            <nav className="flex flex-col gap-4 p-4">
              <button
                onClick={() => scrollToSection("features")}
                className="block w-full text-left text-sm text-stone-600 hover:text-teal-500"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("ai-engine")}
                className="block w-full text-left text-sm text-stone-600 hover:text-teal-500"
              >
                AI Engine
              </button>
              <Link href="/pricing" className="block w-full text-left text-sm text-stone-600 hover:text-teal-500">
                Pricing
              </Link>
              <Link href="/login" className="block w-full text-left text-sm text-stone-600 hover:text-teal-500">
                Login
              </Link>
              <Button asChild className="w-full bg-teal-500 hover:bg-teal-600 text-white">
                <Link href="/register">Get Started</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
