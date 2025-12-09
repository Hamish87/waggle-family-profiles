"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  CalendarDays,
  ShoppingBasket,
  ChefHat,
  Plus,
  ExternalLink,
  Share2,
  Trash2,
  GripVertical,
  Clock,
  Users,
  Sparkles,
  X,
  Search,
} from "lucide-react"

export default function KitchenPage() {
  const [activeTab, setActiveTab] = useState("planner")
  const [showWasteAlert, setShowWasteAlert] = useState(true)
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set())

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const mealPlan = [
    { day: "Mon", lunch: "School Lunch", dinner: { name: "Spaghetti Bolognese", image: "/classic-spaghetti.png" } },
    { day: "Tue", lunch: "School Lunch", dinner: { name: "Taco Tuesday", image: "/delicious-tacos.png" } },
    { day: "Wed", lunch: "Sandwiches", dinner: { name: "Stir Fry Chicken", image: "/colorful-vegetable-stir-fry.png" } },
    { day: "Thu", lunch: "School Lunch", dinner: null },
    { day: "Fri", lunch: "School Lunch", dinner: { name: "Pizza Night", image: "/delicious-pizza.png" } },
    { day: "Sat", lunch: null, dinner: null },
    { day: "Sun", lunch: "Brunch", dinner: null },
  ]

  const groceryCategories = [
    {
      category: "Produce",
      color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      items: [
        { id: 1, name: "Avocados", quantity: "3 ripe ones", reason: "For Guacamole (Tuesday Dinner)" },
        { id: 2, name: "Spinach", quantity: "1 bag", reason: "For Smoothies & Salads" },
        { id: 3, name: "Bell Peppers", quantity: "2 red, 1 yellow", reason: "For Stir Fry (Wednesday)" },
      ],
    },
    {
      category: "Dairy",
      color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      items: [
        { id: 4, name: "Milk", quantity: "1 gallon", reason: "Breakfast & Recipes" },
        { id: 5, name: "Cheddar Cheese", quantity: "8 oz", reason: "For Tacos (Tuesday)" },
      ],
    },
    {
      category: "Pantry",
      color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      items: [
        { id: 6, name: "Pasta", quantity: "2 boxes spaghetti", reason: "For Monday Dinner" },
        { id: 7, name: "Taco Shells", quantity: "1 box", reason: "For Taco Tuesday" },
        { id: 8, name: "Olive Oil", quantity: "1 bottle", reason: "General Cooking" },
      ],
    },
    {
      category: "Meat & Protein",
      color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      items: [
        { id: 9, name: "Ground Beef", quantity: "2 lbs", reason: "For Spaghetti & Tacos" },
        { id: 10, name: "Chicken Breast", quantity: "1.5 lbs", reason: "For Wednesday Stir Fry" },
      ],
    },
  ]

  const recipes = [
    {
      id: 1,
      name: "Classic Spaghetti Bolognese",
      image: "/spaghetti-bolognese.png",
      time: "45 min",
      tags: ["Italian", "Family Favorite"],
    },
    { id: 2, name: "Easy Tacos", image: "/delicious-tacos.png", time: "20 min", tags: ["Quick", "Mexican"] },
    {
      id: 3,
      name: "Chicken Stir Fry",
      image: "/chicken-stir-fry.png",
      time: "30 min",
      tags: ["Healthy", "Asian"],
    },
    {
      id: 4,
      name: "Homemade Pizza",
      image: "/homemade-pizza.png",
      time: "60 min",
      tags: ["Kids Favorite", "Weekend"],
    },
    {
      id: 5,
      name: "Salmon with Roasted Veggies",
      image: "/salmon-vegetables.png",
      time: "35 min",
      tags: ["Healthy", "Quick"],
    },
    {
      id: 6,
      name: "Beef Chili",
      image: "/beef-chili.jpg",
      time: "90 min",
      tags: ["Comfort Food", "Batch Cook"],
    },
  ]

  const toggleItem = (id: number) => {
    const newChecked = new Set(checkedItems)
    if (newChecked.has(id)) {
      newChecked.delete(id)
    } else {
      newChecked.add(id)
    }
    setCheckedItems(newChecked)
  }

  const totalItems = groceryCategories.reduce((acc, cat) => acc + cat.items.length, 0)
  const checkedCount = checkedItems.size

  return (
    <div className="space-y-6">
      {showWasteAlert && (
        <Card className="border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/20">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <p className="text-sm text-amber-900 dark:text-amber-100">
                <strong>Waste Watch:</strong> Your spinach expires in 2 days. Use it in a smoothie?
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setShowWasteAlert(false)}>
              <X className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Kitchen</h1>
          <p className="text-sm text-muted-foreground">Your culinary command center</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="planner" className="gap-2">
            <CalendarDays className="h-4 w-4" />
            <span className="hidden sm:inline">Weekly Planner</span>
            <span className="sm:hidden">Plan</span>
          </TabsTrigger>
          <TabsTrigger value="grocery" className="gap-2">
            <ShoppingBasket className="h-4 w-4" />
            <span className="hidden sm:inline">Grocery List</span>
            <span className="sm:hidden">Shop</span>
            <Badge variant="secondary" className="ml-1">
              {totalItems}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="recipes" className="gap-2">
            <ChefHat className="h-4 w-4" />
            <span className="hidden sm:inline">Recipes</span>
            <span className="sm:hidden">Cook</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab A: Weekly Planner */}
        <TabsContent value="planner" className="space-y-6">
          {/* AI Suggestion Banner */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="flex items-start gap-3 p-4">
              <Sparkles className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">AI Suggestion</p>
                <p className="text-sm text-muted-foreground">
                  It's cold on Thursday. How about moving the <strong>Chili</strong> to that night?
                </p>
              </div>
              <Button size="sm" variant="outline" className="ml-auto bg-transparent">
                Apply
              </Button>
            </CardContent>
          </Card>

          <div className="flex gap-6">
            {/* 7-Day Grid */}
            <div className="flex-1">
              <ScrollArea className="w-full">
                <div className="flex gap-4 pb-4 lg:grid lg:grid-cols-7">
                  {mealPlan.map((day) => (
                    <Card key={day.day} className="min-w-[200px] border-zinc-200 shadow-sm lg:min-w-0">
                      <CardHeader className="p-4 pb-3">
                        <CardTitle className="text-base">{day.day}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 p-4 pt-0">
                        {/* Lunch Slot */}
                        <div className="rounded-lg border border-dashed border-zinc-300 p-3">
                          <p className="mb-2 text-xs font-medium text-muted-foreground">Lunch</p>
                          {day.lunch ? (
                            <Badge variant="secondary" className="text-xs">
                              {day.lunch}
                            </Badge>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                            >
                              <Plus className="mr-1 h-3 w-3" />
                              Add Meal
                            </Button>
                          )}
                        </div>

                        {/* Dinner Slot */}
                        <div className="rounded-lg border border-zinc-200 p-3">
                          <p className="mb-2 text-xs font-medium text-muted-foreground">Dinner</p>
                          {day.dinner ? (
                            <div className="space-y-2">
                              <img
                                src={day.dinner.image || "/placeholder.svg"}
                                alt={day.dinner.name}
                                className="w-full rounded-md object-cover h-20"
                              />
                              <p className="text-sm font-medium leading-tight">{day.dinner.name}</p>
                            </div>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                            >
                              <Plus className="mr-1 h-3 w-3" />
                              Add Meal
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Recipe Stash Sidebar */}
            <Card className="hidden w-64 border-zinc-200 shadow-sm xl:block">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Recipe Stash</CardTitle>
                <CardDescription className="text-xs">Drag to add to plan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 p-4 pt-0">
                {recipes.slice(0, 4).map((recipe) => (
                  <div
                    key={recipe.id}
                    className="group flex cursor-move items-center gap-2 rounded-lg border border-zinc-200 p-2 hover:border-primary hover:bg-primary/5"
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground" />
                    <img
                      src={recipe.image || "/placeholder.svg"}
                      alt={recipe.name}
                      className="h-10 w-14 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{recipe.name}</p>
                      <p className="text-xs text-muted-foreground">{recipe.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab B: Smart Grocery List */}
        <TabsContent value="grocery" className="space-y-6">
          {/* Quick Add Bar */}
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="p-4">
              <div className="flex gap-2">
                <Input placeholder="Paste a recipe URL or type 'We need milk'..." className="flex-1" />
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Progress Bar */}
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium">Shopping Progress</p>
                <p className="text-sm text-muted-foreground">
                  {checkedCount}/{totalItems} items
                </p>
              </div>
              <div className="h-2 rounded-full bg-zinc-100 overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(checkedCount / totalItems) * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Categorized List */}
          <div className="space-y-4">
            {groceryCategories.map((category) => (
              <Card key={category.category} className="border-zinc-200 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{category.category}</CardTitle>
                    <Badge className={category.color}>{category.items.length}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 p-4 pt-0">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 rounded-lg border border-zinc-200 p-3 hover:border-zinc-300"
                    >
                      <button
                        onClick={() => toggleItem(item.id)}
                        className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                          checkedItems.has(item.id) ? "border-primary bg-primary" : "border-zinc-300"
                        }`}
                      >
                        {checkedItems.has(item.id) && (
                          <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                            <path
                              d="M10 3L4.5 8.5L2 6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${checkedItems.has(item.id) ? "line-through text-muted-foreground" : ""}`}
                        >
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{item.quantity}</p>
                        <div className="mt-1 flex items-center gap-1">
                          <Sparkles className="h-3 w-3 text-primary" />
                          <p className="text-xs text-primary">{item.reason}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Export Actions */}
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="flex items-center justify-between p-4">
              <p className="text-sm font-medium">Ready to shop?</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="gap-2">
                    <Share2 className="h-4 w-4" />
                    Export List
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <ShoppingBasket className="mr-2 h-4 w-4" />
                    Export to Bring!
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Copy to Clipboard
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Share2 className="mr-2 h-4 w-4" />
                    Send via WhatsApp
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab C: Recipes Library */}
        <TabsContent value="recipes" className="space-y-6">
          {/* Search Bar */}
          <Card className="border-zinc-200 shadow-sm">
            <CardContent className="p-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search recipes or paste URL to import..." className="pl-10" />
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Import
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recipe Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <Card
                key={recipe.id}
                className="group cursor-pointer overflow-hidden border-zinc-200 shadow-sm hover:border-primary hover:shadow-md transition-all"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={recipe.image || "/placeholder.svg"}
                    alt={recipe.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{recipe.name}</CardTitle>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {recipe.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />4 servings
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2 p-4 pt-0">
                  {recipe.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
