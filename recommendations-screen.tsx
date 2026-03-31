"use client"

import { ArrowLeft, Check, CircleOff, Sparkles, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"

const intentLabels = {
  class: "Class project",
  gift: "Make a gift",
  curious: "Just curious",
  idea: "I have an idea",
}

const timeLabels = {
  week: "This week",
  month: "This month",
  "no-rush": "No rush",
}

export function QuestionExperienceScreen() {
  const { setScreen, intent, timeAvailable, setExperience } = useApp()

  const experienceOptions = [
    { icon: CircleOff, label: "Never", value: "never" as const },
    { icon: Sparkles, label: "A little", value: "little" as const },
    { icon: Award, label: "I'm experienced", value: "experienced" as const },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setScreen("question-time")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </button>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Step 3 of 4</p>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-primary rounded-full transition-all" />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        {/* Previous Selections */}
        <div className="bg-accent rounded-lg p-3 space-y-1">
          {intent && (
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              <span className="text-sm text-accent-foreground">{intentLabels[intent]}</span>
            </div>
          )}
          {timeAvailable && (
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              <span className="text-sm text-accent-foreground">{timeLabels[timeAvailable]}</span>
            </div>
          )}
        </div>

        {/* Question */}
        <h2 className="text-xl font-bold text-foreground text-center">
          Have you made anything before?
        </h2>

        {/* Experience Options */}
        <div className="space-y-3">
          {experienceOptions.map(({ icon: Icon, label, value }) => (
            <Button
              key={value}
              variant="outline"
              className="w-full h-14 justify-start gap-4 bg-card border-2 hover:border-primary hover:bg-accent transition-all text-base"
              onClick={() => {
                setExperience(value)
                setScreen("recommendations")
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
            onClick={() => setScreen("question-time")}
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
