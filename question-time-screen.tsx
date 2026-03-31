"use client"

import { Check, Lock, Calendar, Wrench, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useApp } from "@/lib/app-context"

export function MyProgressScreen() {
  const { setScreen, certifications, booking, setSelectedEquipment } = useApp()

  const handleCertificationClick = (cert: typeof certifications[0]) => {
    if (!cert.certified) {
      setSelectedEquipment(cert.name)
      setScreen("training")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Tab Navigation */}
      <nav className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto flex">
          <button
            className="flex-1 py-4 text-sm font-medium text-primary border-b-2 border-primary"
          >
            My Progress
          </button>
          <button
            onClick={() => setScreen("welcome")}
            className="flex-1 py-4 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Discover
          </button>
          <button
            onClick={() => setScreen("gallery")}
            className="flex-1 py-4 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Browse
          </button>
        </div>
      </nav>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        {/* My Certifications */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">My Certifications</h2>
          <div className="grid grid-cols-2 gap-3">
            {certifications.map((cert) => (
              <button
                key={cert.name}
                onClick={() => handleCertificationClick(cert)}
                className={`p-4 rounded-lg border-2 text-center transition-all ${
                  cert.certified
                    ? "border-success/30 bg-success/10"
                    : "border-border bg-muted hover:border-primary"
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  {cert.certified ? (
                    <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                      <Check className="h-5 w-5 text-success" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-muted-foreground/20 flex items-center justify-center">
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )}
                  <span className="font-medium text-sm text-foreground">{cert.name}</span>
                  <span className={`text-xs ${cert.certified ? "text-success" : "text-muted-foreground"}`}>
                    {cert.certified ? "Certified" : "Not certified"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Upcoming Bookings */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">Upcoming Bookings</h2>
          {booking ? (
            <Card className="bg-card">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{booking.date} {booking.time.split(" - ")[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Wrench className="h-4 w-4" />
                      <span>{booking.equipment} - {booking.project}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Eye className="h-3 w-3" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-card">
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No upcoming bookings</p>
                <Button 
                  variant="link" 
                  className="mt-2"
                  onClick={() => setScreen("gallery")}
                >
                  Browse projects to get started
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Free Filament Remaining */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">Free Filament Remaining</h2>
          <Card className="bg-card">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold text-foreground">450g</span>
                <span className="text-muted-foreground">/ 500g</span>
              </div>
              <Progress value={90} className="h-2" />
              <p className="text-xs text-muted-foreground">Resets each semester</p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
