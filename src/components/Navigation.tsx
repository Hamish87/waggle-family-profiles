"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, X, ChevronDown } from "lucide-react"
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

  const primaryNavItems = [
    { 
      type: "button", 
      label: "Features", 
      action: () => scrollToSection("features") 
    },
    { 
      type: "button", 
      label: "AI Engine", 
      action: () => scrollToSection("ai-engine") 
    },
    { 
      type: "link", 
      label: "Pricing", 
      href: "/pricing" 
    },
  ]

  const secondaryNavItems = [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Help", href: "/help" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-rose-200/80 bg-rose-50/80 backdrop-blur-lg">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/images/cb8bacc7-38fd-42d0-8555.jpeg" alt="Waggle Logo" className="h-8 w-auto" />
            <span className="text-xl font-bold text-stone-900">🐝 Waggle</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {/* Primary Navigation Items */}
            {primaryNavItems.map((item, index) => (
              item.type === "button" ? (
                <button
                  key={index}
                  onClick={item.action}
                  className="relative text-sm font-medium text-stone-600 hover:text-teal-500 transition-all duration-200 hover:scale-105 px-3 py-2 rounded-md hover:bg-teal-50/50"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={index}
                  href={item.href}
                  className="relative text-sm font-medium text-stone-600 hover:text-teal-500 transition-all duration-200 hover:scale-105 px-3 py-2 rounded-md hover:bg-teal-50/50"
                >
                  {item.label}
                </Link>
              )
            ))}

            {/* Secondary Navigation Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium text-stone-600 hover:text-teal-500 transition-all duration-200 hover:scale-105 px-3 py-2 rounded-md hover:bg-teal-50/50">
                  More
                  <ChevronDown className="h-3 w-3" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-white/95 backdrop-blur-lg border-rose-200">
                {secondaryNavItems.map((item, index) => (
                  <DropdownMenuItem key={index} asChild>
                    <Link 
                      href={item.href}
                      className="flex items-center px-3 py-2 text-sm text-stone-600 hover:text-teal-500 hover:bg-teal-50/50 transition-colors cursor-pointer"
                    >
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Auth Navigation */}
            <div className="flex items-center gap-3 ml-2 pl-3 border-l border-rose-200">
              <Link 
                href="/login" 
                className="text-sm font-medium text-stone-600 hover:text-teal-500 transition-all duration-200 hover:scale-105 px-3 py-2 rounded-md hover:bg-teal-50/50"
              >
                Login
              </Link>
              <Button asChild className="bg-teal-500 hover:bg-teal-600 text-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105">
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-stone-900 p-2 rounded-md hover:bg-rose-100/50 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-rose-200 bg-rose-50/95 backdrop-blur-lg">
            <nav className="flex flex-col gap-1 p-4">
              {/* Primary Items */}
              {primaryNavItems.map((item, index) => (
                item.type === "button" ? (
                  <button
                    key={index}
                    onClick={item.action}
                    className="block w-full text-left text-sm font-medium text-stone-600 hover:text-teal-500 hover:bg-teal-50/50 px-3 py-3 rounded-md transition-colors"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={index}
                    href={item.href}
                    className="block w-full text-left text-sm font-medium text-stone-600 hover:text-teal-500 hover:bg-teal-50/50 px-3 py-3 rounded-md transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              ))}

              {/* Divider */}
              <div className="border-t border-rose-200 my-2" />

              {/* Secondary Items */}
              {secondaryNavItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="block w-full text-left text-sm text-stone-600 hover:text-teal-500 hover:bg-teal-50/50 px-3 py-3 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              {/* Divider */}
              <div className="border-t border-rose-200 my-2" />

              {/* Auth Items */}
              <Link
                href="/login"
                className="block w-full text-left text-sm font-medium text-stone-600 hover:text-teal-500 hover:bg-teal-50/50 px-3 py-3 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Button asChild className="w-full bg-teal-500 hover:bg-teal-600 text-white mt-2">
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
