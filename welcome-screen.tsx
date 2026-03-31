"use client"

import { ArrowLeft, ArrowRight, Clock, Star, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useApp, projects } from "@/lib/app-context"

export function RecommendationsScreen() {
  const { setScreen, setSelectedProject } = useApp()

  // Get recommended projects (first 3 for now)
  const recommendedProjects = [
    projects.find(p => p.id === "cutting-board")!,
    projects.find(p => p.id === "custom-mug")!,
    projects.find(p => p.id === "plant-pot")!,
  ]

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project)
    setScreen("project-detail")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setScreen("question-experience")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-4">
        <h2 className="text-xl font-bold text-foreground">
          Based on your answers, here are 3 perfect projects:
        </h2>

        {/* Primary Recommendation */}
        <Card className="border-2 border-primary bg-card shadow-md">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                <Star className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <Badge className="bg-secondary text-secondary-foreground text-xs">
                  RECOMMENDED
                </Badge>
                <h3 className="font-bold text-foreground">{recommendedProjects[0].title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{recommendedProjects[0].time}</span>
                  <span className="text-muted-foreground">|</span>
                  <span>{recommendedProjects[0].skill} friendly</span>
                </div>
              </div>
            </div>
            
            <div className="bg-accent rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Lightbulb className="h-4 w-4 text-primary mt-0.5" />
                <p className="text-sm text-accent-foreground">
                  <span className="font-medium">Why this?</span> Quick to make, impressive results, just one simple training
                </p>
              </div>
            </div>

            <Button 
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => handleProjectClick(recommendedProjects[0])}
            >
              Get Started
            </Button>
          </CardContent>
        </Card>

        {/* Secondary Recommendations */}
        {recommendedProjects.slice(1).map((project) => (
          <Card 
            key={project.id}
            className="border bg-card hover:border-primary transition-colors cursor-pointer"
            onClick={() => handleProjectClick(project)}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                <Star className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{project.title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{project.time}</span>
                  <span>|</span>
                  <span>{project.skill}</span>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </CardContent>
          </Card>
        ))}

        {/* See More Link */}
        <button
          onClick={() => setScreen("gallery")}
          className="text-sm text-muted-foreground hover:text-primary underline underline-offset-2 mx-auto block pt-2"
        >
          See more projects
          <ArrowRight className="inline ml-1 h-3 w-3" />
        </button>
      </main>
    </div>
  )
}
