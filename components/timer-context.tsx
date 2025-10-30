"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface TimerContextType {
  isRunning: boolean
  startTimer: () => void
  stopTimer: () => void
}

const TimerContext = createContext<TimerContextType | undefined>(undefined)

export function TimerProvider({ children }: { children: ReactNode }) {
  const [isRunning, setIsRunning] = useState(true)

  const startTimer = () => setIsRunning(true)
  const stopTimer = () => setIsRunning(false)

  return <TimerContext.Provider value={{ isRunning, startTimer, stopTimer }}>{children}</TimerContext.Provider>
}

export function useTimer() {
  const context = useContext(TimerContext)
  if (context === undefined) {
    throw new Error("useTimer must be used within a TimerProvider")
  }
  return context
}
