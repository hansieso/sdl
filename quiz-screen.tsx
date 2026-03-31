"use client"

import { useState } from "react"
import { ArrowLeft, Clock, Award, Wrench, Package, GraduationCap, DollarSign, Check, Lock, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useApp } from "@/lib/app-context"

export function ProjectDetailScreen() {
  const { setScreen, selectedProject, certifications, setSelectedEquipment } = useApp()
  const [showModal, setShowModal] = useState(false)

  if (!selectedProject) {
    return null
  }

  const equipmentCert = certifications.find(c => c.name === selectedProject.equipment)
  const isCertified = equipmentCert?.certified ?? false

  const handleStartProject = () => {
    setShowModal(true)
  }

  const handleModalAction = () => {
    setSelectedEquipment(selectedProject.equipment)
    if (isCertified) {
      setScreen("calendar")
    } else {
      setScreen("training")
    }
    setShowModal(false)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setScreen("recommendations")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to recommendations</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full">
        {/* Project Image */}
        <div className="w-full h-48 bg-muted flex items-center justify-center">
          <Wrench className="h-16 w-16 text-muted-foreground" />
        </div>

        <div className="p-5 space-y-4">
          {/* Title */}
          <h1 className="text-2xl font-bold text-foreground">{selectedProject.title}</h1>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="gap-1">
              <Award className="h-3 w-3" />
              {selectedProject.skill}
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <Clock className="h-3 w-3" />
              {selectedProject.time}
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <Wrench className="h-3 w-3" />
              {selectedProject.equipment}
            </Badge>
          </div>

          {/* What You'll Need */}
          <div className="border rounded-lg p-4 bg-card space-y-2">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              {"What You'll Need"}
            </h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• {selectedProject.materials}</li>
              <li>• Design file ({"we'll help"})</li>
              <li>• No prior experience needed</li>
            </ul>
          </div>

          {/* What You'll Learn */}
          <div className="border rounded-lg p-4 bg-card space-y-2">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              {"What You'll Learn"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {selectedProject.whatYouLearn}
            </p>
          </div>

          {/* Materials Cost */}
          <div className="border rounded-lg p-4 bg-card space-y-2">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              Materials Cost
            </h3>
            <p className="text-sm text-muted-foreground">
              {selectedProject.cost}
            </p>
          </div>

          {/* Start Button */}
          <Button 
            className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 text-base"
            onClick={handleStartProject}
          >
            Start This Project
          </Button>
        </div>
      </main>

      {/* Certification Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5 z-50">
          <div className="bg-card rounded-xl shadow-xl max-w-sm w-full p-6 space-y-4">
            {isCertified ? (
              <>
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center">
                    <Check className="h-8 w-8 text-success" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center text-foreground">Ready to Start!</h3>
                <p className="text-center text-muted-foreground">
                  To make this project, you need:
                </p>
                <div className="bg-success/10 border border-success/30 rounded-lg p-3 flex items-center gap-3">
                  <Check className="h-5 w-5 text-success" />
                  <div>
                    <p className="font-medium text-foreground">{selectedProject.equipment} Certification</p>
                    <p className="text-sm text-muted-foreground">(Completed!)</p>
                  </div>
                </div>
                <p className="text-sm text-center text-muted-foreground">
                  Next step: Book equipment time
                </p>
                <Button 
                  className="w-full bg-primary text-primary-foreground"
                  onClick={handleModalAction}
                >
                  Book {selectedProject.equipment}
                </Button>
              </>
            ) : (
              <>
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                    <AlertTriangle className="h-8 w-8 text-secondary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center text-foreground">Training Required</h3>
                <p className="text-center text-muted-foreground">
                  To make this project, you need:
                </p>
                <div className="bg-muted border rounded-lg p-3 flex items-center gap-3">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">{selectedProject.equipment} Certification</p>
                    <p className="text-sm text-muted-foreground">(Not yet completed)</p>
                  </div>
                </div>
                <p className="text-sm text-center text-muted-foreground">
                  Complete a quick 5-minute training first
                </p>
                <Button 
                  className="w-full bg-primary text-primary-foreground"
                  onClick={handleModalAction}
                >
                  Start Training Now
                </Button>
              </>
            )}
            <button
              onClick={() => setShowModal(false)}
              className="w-full text-sm text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
