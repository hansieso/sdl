"use client"

import { useState } from "react"
import { Search, BookOpen, Gift, Eye, Lightbulb, ArrowRight, Scissors } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useApp, projects } from "@/lib/app-context"

export function WelcomeScreen() {
  const { setScreen, setIntent, setSearchQuery, setSelectedProject } = useApp()
  const [search, setSearch] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)

  const suggestions = search.length > 0
    ? [
        ...projects
          .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
          .slice(0, 3)
          .map(p => ({ type: "project" as const, name: p.title, item: p })),
        ...["3D Printer", "Laser Cutter", "Sewing Machine", "Vinyl Cutter"]
          .filter(e => e.toLowerCase().includes(search.toLowerCase()))
          .slice(0, 2)
          .map(e => ({ type: "equipment" as const, name: e })),
      ]
    : []

  const handleSearch = () => {
    if (search.trim()) {
      setSearchQuery(search)
      setScreen("search-results")
    }
  }

  const handleSuggestionClick = (suggestion: typeof suggestions[0]) => {
    if (suggestion.type === "project" && "item" in suggestion) {
      setSelectedProject(suggestion.item)
      setScreen("project-detail")
    } else {
      setSearchQuery(suggestion.name)
      setScreen("search-results")
    }
    setShowSuggestions(false)
  }

  const intentButtons = [
    { icon: BookOpen, label: "Class project", intent: "class" as const },
    { icon: Gift, label: "Make a gift", intent: "gift" as const },
    { icon: Eye, label: "Just curious", intent: "curious" as const },
    { icon: Lightbulb, label: "I have an idea", intent: "idea" as const },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-primary text-primary-foreground p-4 text-center">
        <h1 className="text-xl font-bold">Shapiro Design Lab</h1>
      </header>

      <main className="flex-1 p-5 flex flex-col gap-6 max-w-md mx-auto w-full">
        {/* Search Bar */}
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search projects or equipment..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setShowSuggestions(e.target.value.length > 0)
              }}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              onFocus={() => setShowSuggestions(search.length > 0)}
              className="pl-10 h-12 text-base border-2 rounded-lg bg-card"
            />
          </div>
          
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-card border-2 rounded-lg shadow-lg z-10 overflow-hidden">
              {suggestions.map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full px-4 py-3 text-left hover:bg-accent flex items-center gap-3 border-b last:border-b-0"
                >
                  {suggestion.type === "project" ? (
                    <Scissors className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <span className="text-sm">🔧</span>
                  )}
                  <span className="text-sm">{suggestion.name}</span>
                  <span className="text-xs text-muted-foreground ml-auto capitalize">
                    {suggestion.type}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Welcome Illustration */}
        <div className="flex flex-col items-center text-center gap-3 py-4">
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center">
            <Scissors className="h-12 w-12 text-secondary-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Welcome to Shapiro Design Lab!</h2>
          <p className="text-muted-foreground">{"Let's find the perfect project for you"}</p>
        </div>

        {/* Main Question */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-center text-foreground">
            What brings you here today?
          </h3>

          {/* 2x2 Grid of Intent Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {intentButtons.map(({ icon: Icon, label, intent }) => (
              <Button
                key={intent}
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-card border-2 hover:border-primary hover:bg-accent transition-all"
                onClick={() => {
                  setIntent(intent)
                  setScreen("question-time")
                }}
              >
                <Icon className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium">{label}</span>
              </Button>
            ))}
          </div>

          {/* I know what I want button */}
          <Button
            variant="outline"
            className="w-full h-12 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => setScreen("direct-booking")}
          >
            I know what I want to make
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Skip Link */}
        <button
          onClick={() => setScreen("gallery")}
          className="text-sm text-muted-foreground hover:text-primary underline underline-offset-2 mx-auto"
        >
          Skip to browse all projects
          <ArrowRight className="inline ml-1 h-3 w-3" />
        </button>
      </main>
    </div>
  )
}
