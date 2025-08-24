"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChartSkeleton } from "@/components/shared/Skeleton"

const mockData = {
  "7d": [
    { name: "Mon", sales: 4000, orders: 24 },
    { name: "Tue", sales: 3000, orders: 18 },
    { name: "Wed", sales: 5000, orders: 32 },
    { name: "Thu", sales: 2780, orders: 16 },
    { name: "Fri", sales: 1890, orders: 12 },
    { name: "Sat", sales: 2390, orders: 15 },
    { name: "Sun", sales: 3490, orders: 22 },
  ],
  "30d": [
    { name: "Week 1", sales: 24000, orders: 145 },
    { name: "Week 2", sales: 18000, orders: 108 },
    { name: "Week 3", sales: 32000, orders: 192 },
    { name: "Week 4", sales: 27800, orders: 167 },
  ],
  "90d": [
    { name: "Month 1", sales: 95000, orders: 570 },
    { name: "Month 2", sales: 87000, orders: 522 },
    { name: "Month 3", sales: 102000, orders: 612 },
  ],
}

interface SalesChartProps {
  loading?: boolean
}

export function SalesChart({ loading }: SalesChartProps) {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("7d")

  if (loading) {
    return <ChartSkeleton />
  }

  const data = mockData[timeRange]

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
              <CardTitle>Sales Overview</CardTitle>
              <CardDescription>Revenue and order trends over time</CardDescription>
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
                  {range === "7d" ? "7 days" : range === "30d" ? "30 days" : "90 days"}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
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
                dataKey="sales"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  )
}
