"use client"

import { useState } from "react"
import { ArrowLeft, Filter, Clock, Star, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { useApp, projects } from "@/lib/app-context"

const skillLevels = ["Beginner", "Easy", "Intermediate", "Advanced"]
const equipment = ["3D Printer", "Laser Cutter", "Sewing Machine", "Vinyl Cutter"]
const timeRanges = ["Under 1 hour", "1-3 hours", "3+ hours"]

export function GalleryScreen() {
  const { setScreen, setSelectedProject } = useApp()
  const [showFilters, setShowFilters] = useState(false)
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([])
  const [selectedTime, setSelectedTime] = useState<string[]>([])

  const toggleFilter = (value: string, list: string[], setter: (val: string[]) => void) => {
    if (list.includes(value)) {
      setter(list.filter(v => v !== value))
    } else {
      setter([...list, value])
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchSkill = selectedSkills.length === 0 || 
      selectedSkills.some(s => project.skill.toLowerCase().includes(s.toLowerCase()))
    const matchEquipment = selectedEquipment.length === 0 || 
      selectedEquipment.includes(project.equipment)
    
    let matchTime = selectedTime.length === 0
    if (!matchTime) {
      const minutes = parseInt(project.time)
      if (selectedTime.includes("Under 1 hour") && minutes < 60) matchTime = true
      if (selectedTime.includes("1-3 hours") && minutes >= 60 && minutes <= 180) matchTime = true
      if (selectedTime.includes("3+ hours") && minutes > 180) matchTime = true
    }
    
    return matchSkill && matchEquipment && matchTime
  })

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project)
    setScreen("project-detail")
  }

  const activeFiltersCount = selectedSkills.length + selectedEquipment.length + selectedTime.length

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setScreen("welcome")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm">Back</span>
            </button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge className="ml-1 h-5 w-5 p-0 flex items-center justify-center bg-primary text-primary-foreground">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>
          <h1 className="text-xl font-bold text-foreground mt-3">Browse All Projects</h1>
        </div>
      </header>

      <div className="flex-1 max-w-4xl mx-auto w-full flex">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden md:block w-64 p-5 border-r bg-card">
          <FilterContent
            selectedSkills={selectedSkills}
            setSelectedSkills={setSelectedSkills}
            selectedEquipment={selectedEquipment}
            setSelectedEquipment={setSelectedEquipment}
            selectedTime={selectedTime}
            setSelectedTime={setSelectedTime}
            toggleFilter={toggleFilter}
          />
        </aside>

        {/* Mobile Filter Overlay */}
        {showFilters && (
          <div className="fixed inset-0 bg-black/50 z-50 md:hidden">
            <div className="absolute right-0 top-0 bottom-0 w-80 bg-card p-5 overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-foreground">Filters</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <FilterContent
                selectedSkills={selectedSkills}
                setSelectedSkills={setSelectedSkills}
                selectedEquipment={selectedEquipment}
                setSelectedEquipment={setSelectedEquipment}
                selectedTime={selectedTime}
                setSelectedTime={setSelectedTime}
                toggleFilter={toggleFilter}
              />
              <Button 
                className="w-full mt-4"
                onClick={() => setShowFilters(false)}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        )}

        {/* Project Grid */}
        <main className="flex-1 p-5">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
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

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects match your filters</p>
              <Button 
                variant="link" 
                onClick={() => {
                  setSelectedSkills([])
                  setSelectedEquipment([])
                  setSelectedTime([])
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

interface FilterContentProps {
  selectedSkills: string[]
  setSelectedSkills: (val: string[]) => void
  selectedEquipment: string[]
  setSelectedEquipment: (val: string[]) => void
  selectedTime: string[]
  setSelectedTime: (val: string[]) => void
  toggleFilter: (value: string, list: string[], setter: (val: string[]) => void) => void
}

function FilterContent({
  selectedSkills,
  setSelectedSkills,
  selectedEquipment,
  setSelectedEquipment,
  selectedTime,
  setSelectedTime,
  toggleFilter,
}: FilterContentProps) {
  return (
    <div className="space-y-6">
      {/* Skill Level */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground text-sm">Skill Level</h3>
        {skillLevels.map((skill) => (
          <label key={skill} className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={selectedSkills.includes(skill)}
              onCheckedChange={() => toggleFilter(skill, selectedSkills, setSelectedSkills)}
            />
            <span className="text-sm text-foreground">{skill}</span>
          </label>
        ))}
      </div>

      {/* Equipment */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground text-sm">Equipment</h3>
        {equipment.map((eq) => (
          <label key={eq} className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={selectedEquipment.includes(eq)}
              onCheckedChange={() => toggleFilter(eq, selectedEquipment, setSelectedEquipment)}
            />
            <span className="text-sm text-foreground">{eq}</span>
          </label>
        ))}
      </div>

      {/* Time Needed */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground text-sm">Time Needed</h3>
        {timeRanges.map((time) => (
          <label key={time} className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={selectedTime.includes(time)}
              onCheckedChange={() => toggleFilter(time, selectedTime, setSelectedTime)}
            />
            <span className="text-sm text-foreground">{time}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
