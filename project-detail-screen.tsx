"use client"

import { ArrowLeft, Printer, Scissors, CircleDot, FileText, Check, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"

const equipmentOptions = [
  { id: "3D Printer", icon: Printer, label: "3D Printer" },
  { id: "Laser Cutter", icon: Scissors, label: "Laser Cutter" },
  { id: "Sewing Machine", icon: CircleDot, label: "Sewing Machine" },
  { id: "Vinyl Cutter", icon: FileText, label: "Vinyl Cutter" },
]

export function DirectBookingScreen() {
  const { setScreen, certifications, selectedEquipment, setSelectedEquipment } = useApp()

  const selectedCert = certifications.find(c => c.name === selectedEquipment)
  const isCertified = selectedCert?.certified ?? false

  const handleEquipmentSelect = (equipmentId: string) => {
    setSelectedEquipment(equipmentId)
  }

  const handleAction = () => {
    if (isCertified) {
      setScreen("calendar")
    } else {
      setScreen("training")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setScreen("welcome")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-foreground">Quick Booking</h1>
          <p className="text-muted-foreground">Skip straight to booking equipment</p>
        </div>

        {/* Equipment Question */}
        <div className="space-y-4">
          <h2 className="font-semibold text-foreground">Which equipment do you need?</h2>
          
          <div className="grid grid-cols-2 gap-3">
            {equipmentOptions.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => handleEquipmentSelect(id)}
                className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all ${
                  selectedEquipment === id
                    ? "border-primary bg-accent"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <Icon className="h-8 w-8 text-primary" />
                <span className="text-sm font-medium text-foreground">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Certification Status */}
        {selectedEquipment && (
          <div className="space-y-4">
            {isCertified ? (
              <div className="bg-success/10 border border-success/30 rounded-lg p-4 flex items-center gap-3">
                <Check className="h-5 w-5 text-success" />
                <div>
                  <p className="font-medium text-foreground">{"You're certified!"}</p>
                  <p className="text-sm text-muted-foreground">Ready to book.</p>
                </div>
              </div>
            ) : (
              <div className="bg-secondary/30 border border-secondary rounded-lg p-4 flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-secondary-foreground" />
                <div>
                  <p className="font-medium text-foreground">Training required first</p>
                  <p className="text-sm text-muted-foreground">Complete a quick 5-minute training</p>
                </div>
              </div>
            )}

            <Button 
              className="w-full h-12 bg-primary text-primary-foreground"
              onClick={handleAction}
            >
              {isCertified ? `Book ${selectedEquipment}` : "Start Training"}
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
