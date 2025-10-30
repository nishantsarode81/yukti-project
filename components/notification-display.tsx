"use client"

import { useEffect, useState } from "react"
import { Bell, X } from "lucide-react"
import { useNotifications, NotificationIcon } from "./notification-context"
import { Button } from "@/components/ui/button"

export function NotificationDisplay() {
  const { notifications, removeNotification, clearNotifications } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  // Update unread count when notifications change
  useEffect(() => {
    setUnreadCount(notifications.length)
  }, [notifications.length])

  // Auto-close notification panel after 10 seconds of inactivity
  useEffect(() => {
    let timeout: NodeJS.Timeout
    if (isOpen) {
      timeout = setTimeout(() => {
        setIsOpen(false)
      }, 10000)
    }
    return () => clearTimeout(timeout)
  }, [isOpen, notifications])

  // Flash the bell icon when new notifications arrive
  useEffect(() => {
    const bell = document.getElementById("notification-bell")
    if (notifications.length > 0 && bell) {
      bell.classList.add("animate-pulse")
      setTimeout(() => {
        bell.classList.remove("animate-pulse")
      }, 2000)
    }
  }, [notifications.length])

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Notification Bell */}
      <div className="relative mb-2">
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full bg-white shadow-lg border-green-200 hover:bg-green-50"
          onClick={() => {
            setIsOpen(!isOpen)
            if (!isOpen) setUnreadCount(0)
          }}
        >
          <Bell id="notification-bell" className="h-6 w-6 text-green-700" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </div>

      {/* Notification Panel */}
      {isOpen && (
        <div className="bg-white rounded-lg shadow-xl border border-gray-200 w-80 max-h-[70vh] overflow-hidden flex flex-col">
          <div className="p-3 bg-green-50 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-medium text-green-800">Notifications</h3>
            <div className="flex gap-2">
              {notifications.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 text-xs text-green-700 hover:text-green-800 hover:bg-green-100"
                  onClick={clearNotifications}
                >
                  Clear all
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="overflow-y-auto flex-grow">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">No notifications</div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {notifications.map((notification) => (
                  <li
                    key={notification.id}
                    className={`p-3 flex items-start gap-3 ${
                      notification.severity === "critical"
                        ? "bg-red-50"
                        : notification.severity === "warning"
                          ? "bg-amber-50"
                          : "bg-white"
                    }`}
                  >
                    <NotificationIcon severity={notification.severity} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{notification.message}</p>
                      <p className="text-xs text-gray-400 mt-1">{notification.timestamp.toLocaleTimeString()}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-gray-400 hover:text-gray-600"
                      onClick={() => removeNotification(notification.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
