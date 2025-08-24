"use client"

import { useEffect, useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Mail, Phone, MapPin } from "lucide-react"

import { DataTable } from "@/components/shared/DataTable"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { apiClient, type User } from "@/lib/apiClient"

export default function CustomersPage() {
  const [customers, setCustomers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true)
        const response = await apiClient.get<{ users: User[] }>("/users?limit=50")
        setCustomers(response.users)
      } catch (error) {
        console.error("Failed to fetch customers:", error)
      } finally {
        setLoading(false)
      }
    }

    if (customers.length === 0) {
      fetchCustomers()
    }
  }, [customers.length])

  const columns: ColumnDef<User>[] = useMemo(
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
        header: "Customer",
        cell: ({ row }) => {
          const customer = row.original
          return (
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={customer.image || "/placeholder.svg"} alt={customer.firstName} />
                <AvatarFallback>
                  {customer.firstName[0]}
                  {customer.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">
                  {customer.firstName} {customer.lastName}
                </div>
                <div className="text-sm text-muted-foreground">{customer.email}</div>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "phone",
        header: "Contact",
        cell: ({ row }) => {
          const customer = row.original
          return (
            <div className="space-y-1">
              <div className="flex items-center text-sm">
                <Mail className="mr-2 h-3 w-3" />
                {customer.email}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="mr-2 h-3 w-3" />
                {customer.phone}
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "address",
        header: "Location",
        cell: ({ row }) => {
          const customer = row.original
          return (
            <div className="flex items-center text-sm">
              <MapPin className="mr-2 h-3 w-3" />
              {customer.address.city}, {customer.address.country}
            </div>
          )
        },
      },
      {
        accessorKey: "age",
        header: "Age",
        cell: ({ row }) => <div className="text-center">{row.getValue("age")}</div>,
      },
      {
        accessorKey: "company",
        header: "Company",
        cell: ({ row }) => {
          const customer = row.original
          return (
            <div>
              <div className="font-medium">{customer.company.name}</div>
              <div className="text-sm text-muted-foreground">{customer.company.title}</div>
            </div>
          )
        },
      },
      {
        accessorKey: "role",
        header: "Status",
        cell: ({ row }) => {
          const role = row.getValue("role") as string
          return <Badge variant={role === "admin" ? "default" : "secondary"}>{role}</Badge>
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const customer = row.original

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
                <DropdownMenuItem onClick={() => navigator.clipboard.writeText(customer.email)}>
                  Copy email
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>View customer</DropdownMenuItem>
                <DropdownMenuItem>View orders</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Delete customer</DropdownMenuItem>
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
      label: "Export Selected",
      action: (selectedRows: User[]) => {
        console.log("Exporting:", selectedRows)
      },
    },
    {
      label: "Delete Selected",
      action: (selectedRows: User[]) => {
        console.log("Deleting:", selectedRows)
      },
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
        <p className="text-muted-foreground">Manage your customer database and view detailed customer information.</p>
      </div>

      <DataTable
        columns={columns}
        data={customers}
        loading={loading}
        title="Customer Database"
        description="A comprehensive list of all customers with their contact information and status."
        searchKey="firstName"
        bulkActions={bulkActions}
      />
    </div>
  )
}
