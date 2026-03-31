"use client"

import { useState } from "react"
import { Check, X, RotateCcw, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useApp } from "@/lib/app-context"

const questions = [
  {
    question: "What should you always do before operating the laser cutter?",
    options: [
      "A) Check that the exhaust fan is running",
      "B) Leave the door open",
      "C) Remove all safety guards",
    ],
    correct: 0,
  },
  {
    question: "What materials should NEVER be cut with the laser cutter?",
    options: [
      "A) Wood and acrylic",
      "B) PVC and vinyl",
      "C) Paper and cardboard",
    ],
    correct: 1,
  },
  {
    question: "What temperature should the laser cutter bed be?",
    options: [
      "A) 50°C",
      "B) Room temperature",
      "C) 70°C",
    ],
    correct: 1,
  },
  {
    question: "If you see flames inside the laser cutter, you should:",
    options: [
      "A) Continue the job",
      "B) Press the emergency stop and alert staff",
      "C) Open the lid immediately",
    ],
    correct: 1,
  },
  {
    question: "How long should you wait after a job before opening the lid?",
    options: [
      "A) Open immediately",
      "B) Wait 10-15 seconds for fumes to clear",
      "C) Wait 5 minutes",
    ],
    correct: 1,
  },
]

export function QuizScreen() {
  const { setScreen, quizQuestion, setQuizQuestion, quizScore, setQuizScore, certifications, setCertifications, selectedEquipment } = useApp()
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [showFinal, setShowFinal] = useState(false)

  const currentQ = questions[quizQuestion]
  const totalQuestions = questions.length
  const passed = quizScore >= 4

  const handleAnswerSelect = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleNext = () => {
    if (selectedAnswer === null) return

    const isCorrect = selectedAnswer === currentQ.correct
    if (isCorrect) {
      setQuizScore(quizScore + 1)
    }

    if (quizQuestion < totalQuestions - 1) {
      setShowResult(true)
      setTimeout(() => {
        setQuizQuestion(quizQuestion + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      }, 1000)
    } else {
      setShowResult(true)
      setTimeout(() => {
        setShowFinal(true)
      }, 1000)
    }
  }

  const handleClaimCertification = () => {
    if (selectedEquipment) {
      setCertifications(
        certifications.map(c =>
          c.name === selectedEquipment ? { ...c, certified: true } : c
        )
      )
    }
    setScreen("my-progress")
  }

  const handleRetry = () => {
    setQuizQuestion(0)
    setQuizScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setShowFinal(false)
  }

  if (showFinal) {
    const finalScore = quizScore + (selectedAnswer === currentQ.correct ? 1 : 0)
    const didPass = finalScore >= 4

    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-5">
        <div className="max-w-md w-full text-center space-y-6">
          {didPass ? (
            <>
              <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto">
                <Award className="h-10 w-10 text-success" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Congratulations! You passed!</h1>
              <p className="text-xl font-semibold text-primary">Score: {finalScore}/{totalQuestions}</p>
              <Button 
                className="w-full h-12 bg-primary text-primary-foreground"
                onClick={handleClaimCertification}
              >
                Claim Certification
              </Button>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto">
                <X className="h-10 w-10 text-secondary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Not quite! Please review and try again.</h1>
              <p className="text-xl font-semibold text-muted-foreground">Score: {finalScore}/{totalQuestions}</p>
              <div className="space-y-3">
                <Button 
                  variant="outline"
                  className="w-full h-12"
                  onClick={() => setScreen("training")}
                >
                  Watch Video Again
                </Button>
                <Button 
                  className="w-full h-12 bg-primary text-primary-foreground"
                  onClick={handleRetry}
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Retake Quiz
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b p-4">
        <div className="max-w-md mx-auto space-y-3">
          <p className="text-sm text-muted-foreground">Question {quizQuestion + 1} of {totalQuestions}</p>
          <Progress value={((quizQuestion + 1) / totalQuestions) * 100} className="h-2" />
        </div>
      </header>

      <main className="flex-1 p-5 max-w-md mx-auto w-full space-y-6">
        {/* Question */}
        <h2 className="text-lg font-bold text-foreground">{currentQ.question}</h2>

        {/* Options */}
        <div className="space-y-3">
          {currentQ.options.map((option, index) => {
            let bgClass = "bg-card border-border hover:border-primary"
            if (showResult) {
              if (index === currentQ.correct) {
                bgClass = "bg-success/10 border-success"
              } else if (index === selectedAnswer && index !== currentQ.correct) {
                bgClass = "bg-destructive/10 border-destructive"
              }
            } else if (selectedAnswer === index) {
              bgClass = "bg-accent border-primary"
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all ${bgClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-foreground">{option}</span>
                  {showResult && index === currentQ.correct && (
                    <Check className="h-5 w-5 text-success" />
                  )}
                  {showResult && index === selectedAnswer && index !== currentQ.correct && (
                    <X className="h-5 w-5 text-destructive" />
                  )}
                </div>
              </button>
            )
          })}
        </div>

        {/* Next Button */}
        <Button 
          className="w-full h-12 bg-primary text-primary-foreground"
          disabled={selectedAnswer === null || showResult}
          onClick={handleNext}
        >
          {quizQuestion < totalQuestions - 1 ? "Next Question" : "Finish Quiz"}
        </Button>
      </main>
    </div>
  )
}
