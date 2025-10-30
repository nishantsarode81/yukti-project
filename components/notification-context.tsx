"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { AlertCircle, AlertTriangle, CheckCircle } from "lucide-react"

export type NotificationSeverity = "info" | "warning" | "critical" | "success"

export interface Notification {
  id: string
  message: string
  severity: NotificationSeverity
  timestamp: Date
}

interface NotificationContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, "id" | "timestamp">) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addNotification = (notification: Omit<Notification, "id" | "timestamp">) => {
    const id = Math.random().toString(36).substring(2, 9)
    setNotifications((prev) => [
      { ...notification, id, timestamp: new Date() },
      ...prev.slice(0, 9), // Keep only the 10 most recent notifications
    ])
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
  }

  const clearNotifications = () => {
    setNotifications([])
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}

export function NotificationIcon({ severity }: { severity: NotificationSeverity }) {
  switch (severity) {
    case "info":
      return <AlertCircle className="h-5 w-5 text-blue-500" />
    case "warning":
      return <AlertTriangle className="h-5 w-5 text-amber-500" />
    case "critical":
      return <AlertCircle className="h-5 w-5 text-red-500" />
    case "success":
      return <CheckCircle className="h-5 w-5 text-green-500" />
  }
}
