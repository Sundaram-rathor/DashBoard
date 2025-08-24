"use client"

import { useEffect, useMemo, useState } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Eye, Package, Truck } from "lucide-react"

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
import { apiClient, type Cart } from "@/lib/apiClient"

const orderStatuses = ["pending", "processing", "shipped", "delivered"] as const
const paymentStatuses = ["paid", "pending", "failed"] as const

export default function OrdersPage() {
  const [orders, setOrders] = useState<Cart[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const response = await apiClient.get<{ carts: Cart[] }>("/carts?limit=50")
        setOrders(response.carts)
      } catch (error) {
        console.error("Failed to fetch orders:", error)
      } finally {
        setLoading(false)
      }
    }

    if (orders.length === 0) {
      fetchOrders()
    }
  }, [orders.length])

  const columns: ColumnDef<Cart>[] = useMemo(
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
        accessorKey: "id",
        header: "Order ID",
        cell: ({ row }) => {
          const id = row.getValue("id") as number
          return <div className="font-mono">#{id.toString().padStart(6, "0")}</div>
        },
      },
      {
        accessorKey: "userId",
        header: "Customer",
        cell: ({ row }) => {
          const userId = row.getValue("userId") as number
          return (
            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={`/placeholder-u.png?height=32&width=32&text=U${userId}`} />
                <AvatarFallback>U{userId}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">Customer {userId}</div>
                <div className="text-sm text-muted-foreground">customer{userId}@example.com</div>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "products",
        header: "Items",
        cell: ({ row }) => {
          const products = row.getValue("products") as Cart["products"]
          return (
            <div className="space-y-1">
              <div className="font-medium">{products.length} items</div>
              <div className="text-sm text-muted-foreground">
                {products
                  .slice(0, 2)
                  .map((p) => p.title)
                  .join(", ")}
                {products.length > 2 && ` +${products.length - 2} more`}
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "total",
        header: "Total",
        cell: ({ row }) => {
          const total = Number.parseFloat(row.getValue("total"))
          const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(total)
          return <div className="font-medium">{formatted}</div>
        },
      },
      {
        id: "payment",
        header: "Payment",
        cell: ({ row }) => {
          const paymentStatus = paymentStatuses[Math.floor(Math.random() * paymentStatuses.length)]
          const getPaymentColor = (status: string) => {
            switch (status) {
              case "paid":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              case "pending":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
              case "failed":
                return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
              default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
            }
          }
          return <Badge className={`${getPaymentColor(paymentStatus)}`}>{paymentStatus}</Badge>
        },
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = orderStatuses[Math.floor(Math.random() * orderStatuses.length)]
          const getStatusColor = (status: string) => {
            switch (status) {
              case "pending":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
              case "processing":
                return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
              case "shipped":
                return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
              case "delivered":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
            }
          }
          return <Badge className={`${getStatusColor(status)}`}>{status}</Badge>
        },
      },
      {
        id: "date",
        header: "Date",
        cell: ({ row }) => {
          const date = new Date()
          date.setDate(date.getDate() - Math.floor(Math.random() * 30))
          return <div className="text-sm">{date.toLocaleDateString()}</div>
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const order = row.original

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
                <DropdownMenuItem onClick={() => navigator.clipboard.writeText(order.id.toString())}>
                  Copy order ID
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Eye className="mr-2 h-4 w-4" />
                  View details
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Package className="mr-2 h-4 w-4" />
                  Update status
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Truck className="mr-2 h-4 w-4" />
                  Track shipment
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">Cancel order</DropdownMenuItem>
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
      label: "Mark as Processing",
      action: (selectedRows: Cart[]) => {
        console.log("Marking as processing:", selectedRows)
      },
    },
    {
      label: "Mark as Shipped",
      action: (selectedRows: Cart[]) => {
        console.log("Marking as shipped:", selectedRows)
      },
    },
    {
      label: "Export Selected",
      action: (selectedRows: Cart[]) => {
        console.log("Exporting:", selectedRows)
      },
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
        <p className="text-muted-foreground">Manage customer orders, track shipments, and update order status.</p>
      </div>

      <DataTable
        columns={columns}
        data={orders}
        loading={loading}
        title="Order Management"
        description="Track and manage all customer orders with advanced filtering and bulk operations."
        searchKey="id"
        bulkActions={bulkActions}
      />
    </div>
  )
}
