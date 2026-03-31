"use client"

import { ArrowLeft, Check, Clock, Calendar, Infinity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"

const intentLabels = {
  class: "Class project",
  gift: "Make a gift",
  curious: "Just curious",
  idea: "I have an idea",
}

export function QuestionTimeScreen() {
  const { setScreen, intent, setTimeAvailable } = useApp()

  const timeOptions = [
    { icon: Clock, label: "This week", value: "week" as const },
    { icon: Calendar, label: "This month", value: "month" as const },
    { icon: Infinity, label: "No rush", value: "no-rush" as const },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setScreen("welcome")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </button>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Step 2 of 4</p>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-primary rounded-full transition-all" />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        {/* Previous Selection */}
        {intent && (
          <div className="bg-accent rounded-lg p-3 flex items-center gap-2">
            <Check className="h-4 w-4 text-primary" />
            <span className="text-sm text-accent-foreground">
              You selected: {intentLabels[intent]}
            </span>
          </div>
        )}

        {/* Question */}
        <h2 className="text-xl font-bold text-foreground text-center">
          How much time do you have?
        </h2>

        {/* Time Options */}
        <div className="space-y-3">
          {timeOptions.map(({ icon: Icon, label, value }) => (
            <Button
              key={value}
              variant="outline"
              className="w-full h-14 justify-start gap-4 bg-card border-2 hover:border-primary hover:bg-accent transition-all text-base"
              onClick={() => {
                setTimeAvailable(value)
                setScreen("question-experience")
              }}
            >
              <Icon className="h-5 w-5 text-primary" />
              {label}
            </Button>
          ))}
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between pt-4">
          <button
            onClick={() => setScreen("welcome")}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="inline mr-1 h-3 w-3" />
            Back
          </button>
          <button
            onClick={() => setScreen("gallery")}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Skip
            <ArrowLeft className="inline ml-1 h-3 w-3 rotate-180" />
          </button>
        </div>
      </main>
    </div>
  )
}
