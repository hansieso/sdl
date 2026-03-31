"use client"

import { Check, Calendar, Clock, Wrench, ClipboardList } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"

export function ConfirmationScreen() {
  const { setScreen, booking } = useApp()

  if (!booking) {
    return null
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 p-5 max-w-md mx-auto w-full flex flex-col items-center justify-center gap-6">
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center">
          <Check className="h-10 w-10 text-success" />
        </div>

        <h1 className="text-2xl font-bold text-foreground">All Set!</h1>

        {/* Booking Details */}
        <div className="w-full bg-accent rounded-lg p-5 space-y-3">
          <h2 className="font-semibold text-foreground">Your Booking:</h2>
          
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-foreground">
              <Calendar className="h-5 w-5 text-primary" />
              <span>{booking.date}</span>
            </div>
            <div className="flex items-center gap-3 text-foreground">
              <Clock className="h-5 w-5 text-primary" />
              <span>{booking.time}</span>
            </div>
            <div className="flex items-center gap-3 text-foreground">
              <Wrench className="h-5 w-5 text-primary" />
              <span>{booking.equipment} - {booking.room}</span>
            </div>
            <div className="flex items-center gap-3 text-foreground">
              <ClipboardList className="h-5 w-5 text-primary" />
              <span>Project: {booking.project}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-3">
          <Button 
            variant="outline"
            className="w-full h-12 border-2 gap-2"
          >
            <Calendar className="h-4 w-4" />
            Add to Calendar
          </Button>
          
          <Button 
            className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => setScreen("my-progress")}
          >
            Done
          </Button>
        </div>

        {/* Footer Text */}
        <p className="text-sm text-muted-foreground">
          Reminder sent to your email
        </p>
      </main>
    </div>
  )
}
