"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import type { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Plus, Shield, UserCheck, UserX } from "lucide-react"

import { DataTable } from "@/components/shared/DataTable"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TeamUser {
  id: number
  firstName: string
  lastName: string
  email: string
  role: "Admin" | "Manager" | "Support" | "Read-only"
  status: "active" | "inactive" | "pending"
  lastActive: string
  image: string
}

const mockUsers: TeamUser[] = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@company.com",
    role: "Admin",
    status: "active",
    lastActive: "2024-03-12",
    image: "/placeholder.svg",
  },
  {
    id: 2,
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@company.com",
    role: "Manager",
    status: "active",
    lastActive: "2024-03-11",
    image: "/placeholder.svg",
  },
  {
    id: 3,
    firstName: "Mike",
    lastName: "Johnson",
    email: "mike.johnson@company.com",
    role: "Support",
    status: "active",
    lastActive: "2024-03-10",
    image: "/placeholder.svg",
  },
  {
    id: 4,
    firstName: "Sarah",
    lastName: "Wilson",
    email: "sarah.wilson@company.com",
    role: "Read-only",
    status: "inactive",
    lastActive: "2024-03-05",
    image: "/placeholder.svg",
  },
  {
    id: 5,
    firstName: "Tom",
    lastName: "Brown",
    email: "tom.brown@company.com",
    role: "Support",
    status: "pending",
    lastActive: "Never",
    image: "/placeholder.svg",
  },
]

export default function UsersPage() {
  const [users] = useState<TeamUser[]>(mockUsers)

  const columns: ColumnDef<TeamUser>[] = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "firstName",
        header: "User",
        cell: ({ row }) => {
          const user = row.original
          return (
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={user.image || "/placeholder.svg"} alt={user.firstName} />
                <AvatarFallback>
                  {user.firstName[0]}
                  {user.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">
                  {user.firstName} {user.lastName}
                </div>
                <div className="text-sm text-muted-foreground">{user.email}</div>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "role",
        header: "Role",
        cell: ({ row }) => {
          const role = row.getValue("role") as string
          const getRoleColor = (role: string) => {
            switch (role) {
              case "Admin":
                return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
              case "Manager":
                return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
              case "Support":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              case "Read-only":
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
              default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
            }
          }
          return (
            <Badge className={getRoleColor(role)}>
              <Shield className="mr-1 h-3 w-3" />
              {role}
            </Badge>
          )
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("status") as string
          const getStatusColor = (status: string) => {
            switch (status) {
              case "active":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              case "inactive":
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
              case "pending":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
              default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
            }
          }
          return <Badge className={getStatusColor(status)}>{status}</Badge>
        },
      },
      {
        accessorKey: "lastActive",
        header: "Last Active",
        cell: ({ row }) => {
          const lastActive = row.getValue("lastActive") as string
          return <div className="text-sm">{lastActive}</div>
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const user = row.original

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
                <DropdownMenuItem onClick={() => navigator.clipboard.writeText(user.email)}>
                  Copy email
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <UserCheck className="mr-2 h-4 w-4" />
                  Edit user
                </DropdownMenuItem>
                <DropdownMenuItem>Change role</DropdownMenuItem>
                <DropdownMenuItem>Reset password</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <UserX className="mr-2 h-4 w-4" />
                  Deactivate user
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )
        },
      },
    ],
    [],
  )

  const bulkActions = [
    {
      label: "Activate Selected",
      action: (selectedRows: TeamUser[]) => {
        console.log("Activating:", selectedRows)
      },
    },
    {
      label: "Deactivate Selected",
      action: (selectedRows: TeamUser[]) => {
        console.log("Deactivating:", selectedRows)
      },
    },
    {
      label: "Change Role",
      action: (selectedRows: TeamUser[]) => {
        console.log("Changing role for:", selectedRows)
      },
    },
  ]

  const roleStats = [
    { role: "Admin", count: users.filter((u) => u.role === "Admin").length, color: "bg-red-500" },
    { role: "Manager", count: users.filter((u) => u.role === "Manager").length, color: "bg-blue-500" },
    { role: "Support", count: users.filter((u) => u.role === "Support").length, color: "bg-green-500" },
    { role: "Read-only", count: users.filter((u) => u.role === "Read-only").length, color: "bg-gray-500" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Users & Roles</h1>
          <p className="text-muted-foreground">Manage team members and their access permissions.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Invite User
        </Button>
      </div>

      {/* Role Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {roleStats.map((stat, index) => (
          <motion.div
            key={stat.role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="rounded-2xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.role}</CardTitle>
                <div className={`w-4 h-4 rounded-full ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.count}</div>
                <p className="text-xs text-muted-foreground">
                  {((stat.count / users.length) * 100).toFixed(1)}% of team
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={users}
        title="Team Members"
        description="Manage user accounts, roles, and permissions with role-based access control."
        searchKey="firstName"
        bulkActions={bulkActions}
      />
    </div>
  )
}
