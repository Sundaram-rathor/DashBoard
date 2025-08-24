"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, Check, X, Archive, Settings, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

interface Notification {
  id: number
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  timestamp: string
  read: boolean
  avatar?: string
  action?: {
    label: string
    onClick: () => void
  }
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    title: "New Order Received",
    message: "Order #12345 has been placed by John Smith for $299.99",
    type: "success",
    timestamp: "2 minutes ago",
    read: false,
    avatar: "/placeholder.svg",
  },
  {
    id: 2,
    title: "Low Stock Alert",
    message: "iPhone 14 Pro is running low on stock (5 units remaining)",
    type: "warning",
    timestamp: "15 minutes ago",
    read: false,
  },
  {
    id: 3,
    title: "Payment Failed",
    message: "Payment for order #12344 has failed. Customer has been notified.",
    type: "error",
    timestamp: "1 hour ago",
    read: true,
  },
  {
    id: 4,
    title: "New Team Member",
    message: "Sarah Wilson has joined your team as a Support agent",
    type: "info",
    timestamp: "2 hours ago",
    read: true,
    avatar: "/placeholder.svg",
  },
  {
    id: 5,
    title: "Weekly Report Ready",
    message: "Your weekly sales report is ready for review",
    type: "info",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: 6,
    title: "System Maintenance",
    message: "Scheduled maintenance will occur tonight from 2-4 AM EST",
    type: "warning",
    timestamp: "2 days ago",
    read: true,
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filter, setFilter] = useState<string>("all")

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "unread") return !notification.read
    if (filter === "read") return notification.read
    if (filter !== "all") return notification.type === filter
    return true
  })

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "error":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "info":
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return "✓"
      case "warning":
        return "⚠"
      case "error":
        return "✕"
      case "info":
      default:
        return "ℹ"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
            <Bell className="h-8 w-8" />
            <span>Notifications</span>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount}
              </Badge>
            )}
          </h1>
          <p className="text-muted-foreground">Stay updated with important alerts and system notifications.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter notifications" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Notifications</SelectItem>
              <SelectItem value="unread">Unread</SelectItem>
              <SelectItem value="read">Read</SelectItem>
              <Separator />
              <SelectItem value="success">Success</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="error">Error</SelectItem>
              <SelectItem value="info">Info</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
            <Check className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
          <CardDescription>Latest alerts and system notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-8">
                <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium">No notifications</h3>
                <p className="text-muted-foreground">You're all caught up!</p>
              </div>
            ) : (
              filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`flex items-start space-x-4 p-4 rounded-lg border transition-colors ${
                    !notification.read ? "bg-muted/50 border-primary/20" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="flex-shrink-0">
                    {notification.avatar ? (
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={notification.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{notification.title[0]}</AvatarFallback>
                      </Avatar>
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${getTypeColor(
                          notification.type,
                        )}`}
                      >
                        {getTypeIcon(notification.type)}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h4 className={`text-sm font-medium ${!notification.read ? "text-foreground" : ""}`}>
                          {notification.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                          <Badge className={`text-xs ${getTypeColor(notification.type)}`}>{notification.type}</Badge>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1 ml-4">
                        {!notification.read && (
                          <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                            <Check className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <Archive className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {notification.action && (
                      <div className="mt-3">
                        <Button variant="outline" size="sm" onClick={notification.action.onClick}>
                          {notification.action.label}
                        </Button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
