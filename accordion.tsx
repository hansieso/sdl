"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useApp } from "@/lib/app-context"

export function TrainingScreen() {
  const { setScreen, selectedEquipment, setQuizQuestion, setQuizScore } = useApp()
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [time, setTime] = useState(0)

  const totalDuration = 300 // 5 minutes in seconds
  const isComplete = progress >= 100

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setTime(prev => {
          const newTime = Math.min(prev + 1, totalDuration)
          setProgress((newTime / totalDuration) * 100)
          return newTime
        })
      }, 50) // Speed up for demo purposes
    }
    return () => clearInterval(interval)
  }, [isPlaying, progress])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleStartQuiz = () => {
    setQuizQuestion(0)
    setQuizScore(0)
    setScreen("quiz")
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
            <span className="text-sm">Back to project</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        <h1 className="text-xl font-bold text-foreground">
          {selectedEquipment || "Equipment"} Safety Training
        </h1>

        {/* Video Player */}
        <div className="relative aspect-video bg-foreground rounded-lg overflow-hidden">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center"
          >
            {isPlaying ? (
              <div className="w-16 h-16 rounded-full bg-card/20 flex items-center justify-center hover:bg-card/30 transition-colors">
                <Pause className="h-8 w-8 text-card" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full bg-card flex items-center justify-center hover:bg-card/90 transition-colors">
                <Play className="h-8 w-8 text-foreground ml-1" />
              </div>
            )}
          </button>
          
          {/* Progress bar at bottom of video */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted-foreground/30">
            <div 
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Time Indicator */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{formatTime(time)} / {formatTime(totalDuration)}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Description */}
        <p className="text-muted-foreground">
          Watch this 5-minute video to learn safe {selectedEquipment?.toLowerCase() || "equipment"} operation.
        </p>

        {/* Quiz Button */}
        <Button 
          className="w-full h-12 text-base"
          disabled={!isComplete}
          onClick={handleStartQuiz}
        >
          {isComplete ? "Take Quiz" : "Take Quiz (after video)"}
        </Button>

        {!isComplete && (
          <p className="text-xs text-center text-muted-foreground">
            Complete the video to unlock the quiz
          </p>
        )}
      </main>
    </div>
  )
}
