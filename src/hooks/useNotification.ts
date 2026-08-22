import { useEffect, useRef, useState } from 'react'

export interface NotificationOptions {
  duration?: number
  type?: 'info' | 'success' | 'warning' | 'error'
  action?: () => void
  actionLabel?: string
}

export interface Notification extends NotificationOptions {
  id: string
  message: string
  createdAt: number
}

export function useNotification() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const timeoutsRef = useRef<Record<string, NodeJS.Timeout>>({})

  const notify = (message: string, options: NotificationOptions = {}) => {
    const id = `notification-${Date.now()}-${Math.random()}`
    const duration = options.duration ?? 3000

    const notification: Notification = {
      id,
      message,
      createdAt: Date.now(),
      ...options,
    }

    setNotifications((prev) => [...prev, notification])

    if (duration > 0) {
      timeoutsRef.current[id] = setTimeout(() => {
        removeNotification(id)
      }, duration)
    }

    return id
  }

  const removeNotification = (id: string) => {
    if (timeoutsRef.current[id]) {
      clearTimeout(timeoutsRef.current[id])
      delete timeoutsRef.current[id]
    }
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAll = () => {
    Object.values(timeoutsRef.current).forEach((timeout) => clearTimeout(timeout))
    timeoutsRef.current = {}
    setNotifications([])
  }

  useEffect(() => {
    return () => clearAll()
  }, [])

  return { notifications, notify, removeNotification, clearAll }
}
