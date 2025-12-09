"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  ListTodo,
  Trophy,
  Calendar,
  Wallet,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  MapPin,
  ChefHat,
  Plus,
  Bell,
  Sparkles,
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

const navigationGroups = [
  {
    label: "Daily Driver",
    items: [
      { name: "Home", href: "/dashboard", icon: Home },
      { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
      { name: "Tasks", href: "/dashboard/tasks", icon: ListTodo },
    ],
  },
  {
    label: "Family Life",
    items: [
      { name: "Map", href: "/dashboard/map", icon: MapPin, badge: "Live" },
      { name: "Meals", href: "/dashboard/meals", icon: ChefHat },
      { name: "Rewards", href: "/dashboard/rewards", icon: Trophy },
    ],
  },
  {
    label: "Household Admin",
    items: [
      { name: "Finance", href: "/dashboard/finance", icon: Wallet },
      { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
]

function NavContent({
  sidebarCollapsed,
  user,
  pathname,
}: {
  sidebarCollapsed: boolean
  user: { name: string; avatar: string; family: string }
  pathname: string
}) {
  return (
    <>
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-4 dark:border-zinc-800">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "gap-2 px-2 hover:bg-zinc-100 dark:hover:bg-zinc-800",
                sidebarCollapsed && "justify-center px-2",
              )}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <span className="text-sm font-bold text-white">W</span>
              </div>
              {!sidebarCollapsed && (
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">{user.family}</span>
                  <span className="text-xs text-muted-foreground">Switch Family</span>
                </div>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>Your Families</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="font-medium">{user.family}</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Plus className="mr-2 h-4 w-4" />
              Create New Family
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {navigationGroups.map((group) => (
          <div key={group.label}>
            {!sidebarCollapsed && (
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.href} href={item.href}>
                    <div
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800",
                        sidebarCollapsed && "justify-center",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 flex-shrink-0" />
                        {!sidebarCollapsed && <span>{item.name}</span>}
                      </div>
                      {!sidebarCollapsed && item.badge && (
                        <Badge variant="secondary" className="bg-accent/10 text-accent">
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
        <div className="mb-3 flex items-center justify-center gap-2">
          <Button variant="ghost" size="icon" className="relative h-9 w-9 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-accent" />
          </Button>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 hover:bg-zinc-100 dark:hover:bg-zinc-800",
                sidebarCollapsed && "justify-center px-2",
              )}
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback className="bg-primary/10 text-primary">{user.name[0]}</AvatarFallback>
              </Avatar>
              {!sidebarCollapsed && (
                <div className="flex flex-col items-start text-left">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">View Profile</p>
                </div>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Profile Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-center gap-2 text-destructive">
              <LogOut className="h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [aiModalOpen, setAiModalOpen] = useState(false)
  const [aiCommand, setAiCommand] = useState("")
  const pathname = usePathname()

  // Mock user data
  const user = {
    name: "Sarah",
    email: "sarah@example.com",
    avatar: "/parent-avatar.jpg",
    role: "parent" as const,
    family: "The Smiths",
  }

  const handleAiCommand = () => {
    console.log("[v0] AI Command:", aiCommand)
    // Handle AI command processing
    setAiModalOpen(false)
    setAiCommand("")
  }




  return (
    <div className="flex h-screen overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex lg:flex-col border-r border-zinc-200 bg-white transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-900",
          sidebarCollapsed ? "lg:w-20" : "lg:w-64",
        )}
      >
        <NavContent sidebarCollapsed={sidebarCollapsed} user={user} pathname={pathname} />
        <Button
          variant="ghost"
          size="icon"
          className="absolute -right-3 top-20 h-6 w-6 rounded-full border border-zinc-200 bg-white shadow-sm hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </aside>

      {/* Mobile Navigation - Sheet */}
      <Sheet>
        <SheetTrigger asChild className="lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="fixed left-4 top-4 z-50 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <div className="flex h-full flex-col">
            <NavContent sidebarCollapsed={false} user={user} pathname={pathname} />
          </div>
        </SheetContent>
      </Sheet>

      <Button
        size="icon"
        onClick={() => setAiModalOpen(true)}
        className="fixed bottom-20 right-6 z-40 h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent shadow-lg hover:shadow-xl lg:hidden"
      >
        <Sparkles className="h-6 w-6 text-white" />
      </Button>

      <Dialog open={aiModalOpen} onOpenChange={setAiModalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Command Center
            </DialogTitle>
            <DialogDescription>Tell Waggle what you need. Try: "Add soccer practice tomorrow at 5pm"</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="What would you like to do?"
              value={aiCommand}
              onChange={(e) => setAiCommand(e.target.value)}
              className="min-h-[120px] resize-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleAiCommand()
                }
              }}
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setAiModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAiCommand} disabled={!aiCommand.trim()}>
                <Sparkles className="mr-2 h-4 w-4" />
                Execute
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-zinc-200 bg-white/80 px-6 py-3 backdrop-blur-lg lg:hidden dark:border-zinc-800 dark:bg-zinc-900/80">
        {[
          { icon: Home, href: "/dashboard", label: "Home" },
          { icon: Calendar, href: "/dashboard/calendar", label: "Calendar" },
          { icon: MapPin, href: "/dashboard/map", label: "Map" },
          { icon: Menu, href: "#", label: "Menu" },
        ].map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-12 w-12 flex-col gap-1",
                  isActive ? "text-primary" : "text-zinc-600 dark:text-zinc-400",
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
        <div className="container mx-auto p-6 lg:p-8">{children}</div>
      </main>
    </div>
  )
}
