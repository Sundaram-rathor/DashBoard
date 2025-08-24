"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChartSkeleton } from "@/components/shared/Skeleton"
import { TrendingUp, TrendingDown, Calendar, Download } from "lucide-react"

const salesData = {
  "7d": [
    { name: "Mon", revenue: 4000, orders: 24, customers: 18 },
    { name: "Tue", revenue: 3000, orders: 18, customers: 15 },
    { name: "Wed", revenue: 5000, orders: 32, customers: 28 },
    { name: "Thu", revenue: 2780, orders: 16, customers: 14 },
    { name: "Fri", revenue: 1890, orders: 12, customers: 10 },
    { name: "Sat", revenue: 2390, orders: 15, customers: 13 },
    { name: "Sun", revenue: 3490, orders: 22, customers: 19 },
  ],
  "30d": [
    { name: "Week 1", revenue: 24000, orders: 145, customers: 120 },
    { name: "Week 2", revenue: 18000, orders: 108, customers: 95 },
    { name: "Week 3", revenue: 32000, orders: 192, customers: 165 },
    { name: "Week 4", revenue: 27800, orders: 167, customers: 142 },
  ],
  "90d": [
    { name: "Jan", revenue: 95000, orders: 570, customers: 485 },
    { name: "Feb", revenue: 87000, orders: 522, customers: 445 },
    { name: "Mar", revenue: 102000, orders: 612, customers: 520 },
  ],
}

interface SalesAnalyticsProps {
  loading?: boolean
}

export function SalesAnalytics({ loading }: SalesAnalyticsProps) {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("30d")
  const [metric, setMetric] = useState<"revenue" | "orders" | "customers">("revenue")

  if (loading) {
    return <ChartSkeleton />
  }

  const data = salesData[timeRange]
  const currentTotal = data.reduce((sum, item) => sum + item[metric], 0)
  const previousTotal = currentTotal * 0.85 // Mock previous period data
  const change = ((currentTotal - previousTotal) / previousTotal) * 100

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card className="rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span>Sales Analytics</span>
                {change > 0 ? (
                  <Badge
                    variant="default"
                    className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                  >
                    <TrendingUp className="mr-1 h-3 w-3" />+{change.toFixed(1)}%
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
                    <TrendingDown className="mr-1 h-3 w-3" />
                    {change.toFixed(1)}%
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>Track sales performance over time</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                {(["revenue", "orders", "customers"] as const).map((m) => (
                  <Button
                    key={m}
                    variant={metric === m ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMetric(m)}
                    className="h-8"
                  >
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </Button>
                ))}
              </div>
              <div className="flex space-x-2">
                {(["7d", "30d", "90d"] as const).map((range) => (
                  <Button
                    key={range}
                    variant={timeRange === range ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTimeRange(range)}
                    className="h-8"
                  >
                    <Calendar className="mr-1 h-3 w-3" />
                    {range === "7d" ? "7 days" : range === "30d" ? "30 days" : "90 days"}
                  </Button>
                ))}
              </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs fill-muted-foreground" />
                <YAxis className="text-xs fill-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey={metric}
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
