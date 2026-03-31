"use client"

import { ArrowLeft, Search, Clock, Star, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useApp, projects } from "@/lib/app-context"

const equipmentList = ["3D Printer", "Laser Cutter", "Sewing Machine", "Vinyl Cutter"]

export function SearchResultsScreen() {
  const { setScreen, searchQuery, setSearchQuery, setSelectedProject, certifications, setSelectedEquipment } = useApp()

  const matchingProjects = projects.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.equipment.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const matchingEquipment = equipmentList.filter(e =>
    e.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project)
    setScreen("project-detail")
  }

  const handleEquipmentClick = (equipment: string, isCertified: boolean) => {
    setSelectedEquipment(equipment)
    if (isCertified) {
      setScreen("calendar")
    } else {
      setScreen("training")
    }
  }

  const hasResults = matchingProjects.length > 0 || matchingEquipment.length > 0

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4 sticky top-0 z-10">
        <div className="max-w-md mx-auto space-y-3">
          <button
            onClick={() => setScreen("welcome")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </button>

          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 bg-card border-2"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        {hasResults ? (
          <>
            <div className="space-y-1">
              <h1 className="text-lg font-bold text-foreground">
                Results for {`"${searchQuery}"`}
              </h1>
              <p className="text-sm text-muted-foreground">
                Found {matchingProjects.length + matchingEquipment.length} results
              </p>
            </div>

            {/* Equipment Results */}
            {matchingEquipment.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-semibold text-foreground">Equipment</h2>
                {matchingEquipment.map((equipment) => {
                  const cert = certifications.find(c => c.name === equipment)
                  const isCertified = cert?.certified ?? false

                  return (
                    <Card key={equipment} className="bg-card">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-foreground">{equipment}</h3>
                            <p className="text-sm text-muted-foreground">
                              {isCertified ? "You are certified" : "Training required"}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleEquipmentClick(equipment, isCertified)}
                          >
                            {isCertified ? "Book Now" : "Get Certified"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </section>
            )}

            {/* Project Results */}
            {matchingProjects.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-semibold text-foreground">Projects</h2>
                <div className="grid grid-cols-2 gap-3">
                  {matchingProjects.map((project) => (
                    <Card
                      key={project.id}
                      className="bg-card hover:border-primary transition-colors cursor-pointer overflow-hidden"
                      onClick={() => handleProjectClick(project)}
                    >
                      <div className="aspect-square bg-muted flex items-center justify-center">
                        <Star className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <CardContent className="p-3 space-y-1">
                        <h3 className="font-semibold text-sm text-foreground line-clamp-2">{project.title}</h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span>{project.skill}</span>
                          <span>|</span>
                          <Clock className="h-3 w-3" />
                          <span>{project.time}</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {project.equipment}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <AlertCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">No results found</h2>
            <p className="text-muted-foreground text-center">
              No results found for {`"${searchQuery}"`}
            </p>
            <p className="text-sm text-muted-foreground">Try browsing all projects instead</p>
            <Button onClick={() => setScreen("gallery")}>
              Browse All Projects
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
