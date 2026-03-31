"use client"

import { ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"

const timeSlots = [
  { id: "1", label: "Tomorrow 2:00pm", date: "Tomorrow", time: "2:00pm - 3:00pm" },
  { id: "2", label: "Friday 3/20/2026 10:00am", date: "Friday, March 20, 2026", time: "10:00am - 11:00am" },
  { id: "3", label: "Saturday 3/21/2026 3:00pm", date: "Saturday, March 21, 2026", time: "3:00pm - 4:00pm" },
]

export function CalendarScreen() {
  const { setScreen, selectedProject, selectedEquipment, selectedTimeSlot, setSelectedTimeSlot, setBooking } = useApp()

  const equipment = selectedEquipment || selectedProject?.equipment || "Equipment"

  const handleConfirmBooking = () => {
    const slot = timeSlots.find(s => s.id === selectedTimeSlot)
    if (slot) {
      setBooking({
        date: slot.date,
        time: slot.time,
        equipment: equipment,
        room: "Room 102",
        project: selectedProject?.title || "Project",
      })
      setScreen("confirmation")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setScreen("project-detail")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-foreground">Book {equipment}</h1>
          <p className="text-muted-foreground">Select an available time slot:</p>
        </div>

        {/* Time Slots */}
        <div className="space-y-3">
          {timeSlots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => setSelectedTimeSlot(slot.id)}
              className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                selectedTimeSlot === slot.id
                  ? "border-primary bg-accent"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">{slot.label}</p>
                  <p className={`text-sm ${selectedTimeSlot === slot.id ? "text-primary" : "text-muted-foreground"}`}>
                    {selectedTimeSlot === slot.id ? "Selected" : "Available"}
                  </p>
                </div>
                {selectedTimeSlot === slot.id && (
                  <Check className="h-5 w-5 text-primary" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Confirm Button */}
        <Button 
          className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 text-base"
          disabled={!selectedTimeSlot}
          onClick={handleConfirmBooking}
        >
          Confirm Booking
        </Button>
      </main>
    </div>
  )
}
