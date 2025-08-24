"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ChartSkeleton } from "@/components/shared/Skeleton"
import { Package, TrendingUp, Eye } from "lucide-react"

const productData = [
  { name: "iPhone 9", sales: 4500, revenue: 54900, views: 12500, category: "smartphones" },
  { name: "iPhone X", sales: 3200, revenue: 89900, views: 8900, category: "smartphones" },
  { name: "Samsung Universe 9", sales: 2800, revenue: 12990, views: 7200, category: "smartphones" },
  { name: "OPPOF19", sales: 2100, revenue: 2800, views: 5600, category: "smartphones" },
  { name: "Huawei P30", sales: 1900, revenue: 4990, views: 4800, category: "smartphones" },
  { name: "MacBook Pro", sales: 1200, revenue: 179900, views: 3200, category: "laptops" },
  { name: "Samsung Galaxy Book", sales: 800, revenue: 175000, views: 2100, category: "laptops" },
  { name: "Microsoft Surface", sales: 650, revenue: 169900, views: 1800, category: "laptops" },
]

interface ProductPerformanceProps {
  loading?: boolean
}

export function ProductPerformance({ loading }: ProductPerformanceProps) {
  const [metric, setMetric] = useState<"sales" | "revenue" | "views">("sales")
  const [viewMode, setViewMode] = useState<"chart" | "table">("chart")

  if (loading) {
    return <ChartSkeleton />
  }

  const topProducts = productData.slice(0, 5)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <Card className="rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Product Performance</CardTitle>
              <CardDescription>Top performing products by sales, revenue, and views</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex rounded-lg border">
                <Button
                  variant={viewMode === "chart" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("chart")}
                  className="rounded-r-none"
                >
                  Chart
                </Button>
                <Button
                  variant={viewMode === "table" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                  className="rounded-l-none"
                >
                  Table
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Metric Selector */}
            <div className="flex space-x-2">
              {(["sales", "revenue", "views"] as const).map((m) => (
                <Button
                  key={m}
                  variant={metric === m ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMetric(m)}
                  className="h-8"
                >
                  {m === "sales" && <Package className="mr-1 h-3 w-3" />}
                  {m === "revenue" && <TrendingUp className="mr-1 h-3 w-3" />}
                  {m === "views" && <Eye className="mr-1 h-3 w-3" />}
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </Button>
              ))}
            </div>

            {viewMode === "chart" ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topProducts} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" className="text-xs fill-muted-foreground" />
                  <YAxis dataKey="name" type="category" width={120} className="text-xs fill-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey={metric} fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                        {index + 1}
                      </div>
                      <Avatar className="h-10 w-10 rounded-lg">
                        <AvatarImage
                          src={`/placeholder-40x40.png?height=40&width=40&text=${product.name.slice(0, 2)}`}
                        />
                        <AvatarFallback className="rounded-lg">{product.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">
                          <Badge variant="secondary" className="text-xs">
                            {product.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">
                        {metric === "revenue"
                          ? `$${product[metric].toLocaleString()}`
                          : product[metric].toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {metric === "sales" && "units sold"}
                        {metric === "revenue" && "total revenue"}
                        {metric === "views" && "page views"}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
