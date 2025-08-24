"use client"

import { useMemo, useState, useEffect } from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, AlertTriangle, Package, TrendingDown } from "lucide-react"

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
import { apiClient, type Product } from "@/lib/apiClient"
import { motion } from "framer-motion"

interface InventoryProduct extends Product {
  reorderThreshold: number
  supplier: string
  lastRestocked: string
}

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await apiClient.get<{ products: Product[] }>("/products?limit=50")
        setProducts(response.products)
      } catch (error) {
        console.error("Failed to fetch products:", error)
      }
    }

    if (products.length === 0) {
      fetchProducts()
    }
  }, [products.length])

  // Transform products to include inventory-specific data
  const inventoryProducts: InventoryProduct[] = useMemo(() => {
    return products.map((product) => ({
      ...product,
      reorderThreshold: Math.floor(Math.random() * 20) + 10,
      supplier: ["Supplier A", "Supplier B", "Supplier C"][Math.floor(Math.random() * 3)],
      lastRestocked: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    }))
  }, [products])

  const lowStockProducts = inventoryProducts.filter((p) => p.stock < p.reorderThreshold)
  const outOfStockProducts = inventoryProducts.filter((p) => p.stock === 0)

  const columns: ColumnDef<InventoryProduct>[] = useMemo(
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
        accessorKey: "title",
        header: "Product",
        cell: ({ row }) => {
          const product = row.original
          return (
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12 rounded-lg">
                <AvatarImage src={product.thumbnail || "/placeholder.svg"} alt={product.title} />
                <AvatarFallback className="rounded-lg">
                  <Package className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">{product.title}</div>
                <div className="text-sm text-muted-foreground">{product.category}</div>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "stock",
        header: "Current Stock",
        cell: ({ row }) => {
          const product = row.original
          const isLowStock = product.stock < product.reorderThreshold
          const isOutOfStock = product.stock === 0

          return (
            <div className="flex items-center space-x-2">
              <span className={isOutOfStock ? "text-red-600" : isLowStock ? "text-yellow-600" : ""}>
                {product.stock}
              </span>
              {isOutOfStock && (
                <Badge variant="destructive" className="text-xs">
                  Out of Stock
                </Badge>
              )}
              {isLowStock && !isOutOfStock && (
                <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">
                  Low Stock
                </Badge>
              )}
            </div>
          )
        },
      },
      {
        accessorKey: "reorderThreshold",
        header: "Reorder Point",
        cell: ({ row }) => <div>{row.getValue("reorderThreshold")}</div>,
      },
      {
        accessorKey: "supplier",
        header: "Supplier",
        cell: ({ row }) => <div>{row.getValue("supplier")}</div>,
      },
      {
        accessorKey: "lastRestocked",
        header: "Last Restocked",
        cell: ({ row }) => {
          const date = new Date(row.getValue("lastRestocked"))
          return <div className="text-sm">{date.toLocaleDateString()}</div>
        },
      },
      {
        accessorKey: "price",
        header: "Unit Cost",
        cell: ({ row }) => {
          const price = Number.parseFloat(row.getValue("price"))
          const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(price * 0.7) // Assume cost is 70% of selling price
          return <div>{formatted}</div>
        },
      },
      {
        id: "totalValue",
        header: "Total Value",
        cell: ({ row }) => {
          const product = row.original
          const totalValue = product.stock * product.price * 0.7
          const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(totalValue)
          return <div className="font-medium">{formatted}</div>
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
          const product = row.original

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
                <DropdownMenuItem>Adjust stock</DropdownMenuItem>
                <DropdownMenuItem>Create purchase order</DropdownMenuItem>
                <DropdownMenuItem>Update reorder point</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>View history</DropdownMenuItem>
                <DropdownMenuItem>Export data</DropdownMenuItem>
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
      label: "Create Purchase Orders",
      action: (selectedRows: InventoryProduct[]) => {
        console.log("Creating POs for:", selectedRows)
      },
    },
    {
      label: "Adjust Stock Levels",
      action: (selectedRows: InventoryProduct[]) => {
        console.log("Adjusting stock for:", selectedRows)
      },
    },
    {
      label: "Export Selected",
      action: (selectedRows: InventoryProduct[]) => {
        console.log("Exporting:", selectedRows)
      },
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
        <p className="text-muted-foreground">Monitor stock levels, manage reorder points, and track inventory value.</p>
      </div>

      {/* Inventory Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card className="rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inventoryProducts.length}</div>
              <p className="text-xs text-muted-foreground">Active SKUs</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{lowStockProducts.length}</div>
              <p className="text-xs text-muted-foreground">Need reordering</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card className="rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{outOfStockProducts.length}</div>
              <p className="text-xs text-muted-foreground">Urgent attention needed</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <Card className="rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${inventoryProducts.reduce((acc, p) => acc + p.stock * p.price * 0.7, 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Inventory worth</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <DataTable
        columns={columns}
        data={inventoryProducts}
        title="Inventory Overview"
        description="Complete inventory management with stock levels, reorder points, and supplier information."
        searchKey="title"
        bulkActions={bulkActions}
      />
    </div>
  )
}
