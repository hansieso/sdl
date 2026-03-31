"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { WelcomeScreen } from "@/components/screens/welcome-screen"
import { QuestionTimeScreen } from "@/components/screens/question-time-screen"
import { QuestionExperienceScreen } from "@/components/screens/question-experience-screen"
import { RecommendationsScreen } from "@/components/screens/recommendations-screen"
import { ProjectDetailScreen } from "@/components/screens/project-detail-screen"
import { CalendarScreen } from "@/components/screens/calendar-screen"
import { ConfirmationScreen } from "@/components/screens/confirmation-screen"
import { GalleryScreen } from "@/components/screens/gallery-screen"
import { MyProgressScreen } from "@/components/screens/my-progress-screen"
import { TrainingScreen } from "@/components/screens/training-screen"
import { QuizScreen } from "@/components/screens/quiz-screen"
import { DirectBookingScreen } from "@/components/screens/direct-booking-screen"
import { SearchResultsScreen } from "@/components/screens/search-results-screen"

function ScreenRouter() {
  const { screen } = useApp()

  switch (screen) {
    case "welcome":
      return <WelcomeScreen />
    case "question-time":
      return <QuestionTimeScreen />
    case "question-experience":
      return <QuestionExperienceScreen />
    case "recommendations":
      return <RecommendationsScreen />
    case "project-detail":
      return <ProjectDetailScreen />
    case "calendar":
      return <CalendarScreen />
    case "confirmation":
      return <ConfirmationScreen />
    case "gallery":
      return <GalleryScreen />
    case "my-progress":
      return <MyProgressScreen />
    case "training":
      return <TrainingScreen />
    case "quiz":
    case "quiz-results":
      return <QuizScreen />
    case "direct-booking":
      return <DirectBookingScreen />
    case "search-results":
      return <SearchResultsScreen />
    default:
      return <WelcomeScreen />
  }
}

export default function Page() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  )
}
