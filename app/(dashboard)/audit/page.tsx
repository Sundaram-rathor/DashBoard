"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import type { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Eye, Download, Filter } from "lucide-react"

import { DataTable } from "@/components/shared/DataTable"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface AuditLog {
  id: number
  timestamp: string
  user: string
  userImage: string
  action: string
  resource: string
  details: string
  ipAddress: string
  userAgent: string
  severity: "low" | "medium" | "high" | "critical"
}

const mockAuditLogs: AuditLog[] = [
  {
    id: 1,
    timestamp: "2024-03-12 14:30:25",
    user: "John Doe",
    userImage: "/placeholder.svg",
    action: "User Login",
    resource: "Authentication",
    details: "Successful login from new device",
    ipAddress: "192.168.1.100",
    userAgent: "Chrome 122.0.0.0",
    severity: "low",
  },
  {
    id: 2,
    timestamp: "2024-03-12 14:25:10",
    user: "Jane Smith",
    userImage: "/placeholder.svg",
    action: "Product Updated",
    resource: "Product #1234",
    details: "Updated product price from $99.99 to $89.99",
    ipAddress: "192.168.1.101",
    userAgent: "Firefox 123.0",
    severity: "medium",
  },
  {
    id: 3,
    timestamp: "2024-03-12 14:20:45",
    user: "Mike Johnson",
    userImage: "/placeholder.svg",
    action: "User Role Changed",
    resource: "User #5678",
    details: "Changed user role from Support to Manager",
    ipAddress: "192.168.1.102",
    userAgent: "Safari 17.3",
    severity: "high",
  },
  {
    id: 4,
    timestamp: "2024-03-12 14:15:30",
    user: "System",
    userImage: "/placeholder.svg",
    action: "Failed Login Attempt",
    resource: "Authentication",
    details: "Multiple failed login attempts detected",
    ipAddress: "203.0.113.1",
    userAgent: "Unknown",
    severity: "critical",
  },
  {
    id: 5,
    timestamp: "2024-03-12 14:10:15",
    user: "Sarah Wilson",
    userImage: "/placeholder.svg",
    action: "Order Cancelled",
    resource: "Order #9876",
    details: "Order cancelled by customer request",
    ipAddress: "192.168.1.103",
    userAgent: "Chrome 122.0.0.0",
    severity: "medium",
  },
]

export default function AuditPage() {
  const [auditLogs] = useState<AuditLog[]>(mockAuditLogs)
  const [severityFilter, setSeverityFilter] = useState<string>("all")

  const filteredLogs = useMemo(() => {
    if (severityFilter === "all") return auditLogs
    return auditLogs.filter((log) => log.severity === severityFilter)
  }, [auditLogs, severityFilter])

  const columns: ColumnDef<AuditLog>[] = useMemo(
    () => [
      {
        accessorKey: "timestamp",
        header: "Timestamp",
        cell: ({ row }) => {
          const timestamp = row.getValue("timestamp") as string
          return <div className="font-mono text-sm">{timestamp}</div>
        },
      },
      {
        accessorKey: "user",
        header: "User",
        cell: ({ row }) => {
          const log = row.original
          return (
            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={log.userImage || "/placeholder.svg"} alt={log.user} />
                <AvatarFallback>
                  {log.user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="font-medium">{log.user}</div>
            </div>
          )
        },
      },
      {
        accessorKey: "action",
        header: "Action",
        cell: ({ row }) => {
          const action = row.getValue("action") as string
          return <Badge variant="outline">{action}</Badge>
        },
      },
      {
        accessorKey: "resource",
        header: "Resource",
        cell: ({ row }) => {
          const resource = row.getValue("resource") as string
          return <div className="font-medium">{resource}</div>
        },
      },
      {
        accessorKey: "details",
        header: "Details",
        cell: ({ row }) => {
          const details = row.getValue("details") as string
          return <div className="max-w-[300px] truncate text-sm text-muted-foreground">{details}</div>
        },
      },
      {
        accessorKey: "severity",
        header: "Severity",
        cell: ({ row }) => {
          const severity = row.getValue("severity") as string
          const getSeverityColor = (severity: string) => {
            switch (severity) {
              case "low":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              case "medium":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
              case "high":
                return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
              case "critical":
                return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
              default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
            }
          }
          return <Badge className={getSeverityColor(severity)}>{severity}</Badge>
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const log = row.original

          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Eye className="mr-2 h-4 w-4" />
                  View details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigator.clipboard.writeText(log.ipAddress)}>
                  Copy IP address
                </DropdownMenuItem>
                <DropdownMenuItem>Export log</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        },
      },
    ],
    [],
  )

  const severityStats = [
    { severity: "Critical", count: auditLogs.filter((l) => l.severity === "critical").length, color: "bg-red-500" },
    { severity: "High", count: auditLogs.filter((l) => l.severity === "high").length, color: "bg-orange-500" },
    { severity: "Medium", count: auditLogs.filter((l) => l.severity === "medium").length, color: "bg-yellow-500" },
    { severity: "Low", count: auditLogs.filter((l) => l.severity === "low").length, color: "bg-green-500" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
          <p className="text-muted-foreground">Monitor system activities and security events.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter by severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Logs
          </Button>
        </div>
      </div>

      {/* Severity Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {severityStats.map((stat, index) => (
          <motion.div
            key={stat.severity}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="rounded-2xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.severity}</CardTitle>
                <div className={`w-4 h-4 rounded-full ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.count}</div>
                <p className="text-xs text-muted-foreground">events logged</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={filteredLogs}
        title="System Activity Log"
        description="Comprehensive audit trail of all system activities and user actions."
        searchKey="action"
      />
    </div>
  )
}
