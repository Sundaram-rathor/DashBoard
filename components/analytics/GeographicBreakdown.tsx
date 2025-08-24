"use client"

import { motion } from "framer-motion"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChartSkeleton } from "@/components/shared/Skeleton"
import { Globe, MapPin } from "lucide-react"

const geoData = [
  { country: "United States", sales: 45230, percentage: 35.2, color: "hsl(var(--chart-1))" },
  { country: "United Kingdom", sales: 28450, percentage: 22.1, color: "hsl(var(--chart-2))" },
  { country: "Germany", sales: 19680, percentage: 15.3, color: "hsl(var(--chart-3))" },
  { country: "France", sales: 15420, percentage: 12.0, color: "hsl(var(--chart-4))" },
  { country: "Canada", sales: 12890, percentage: 10.0, color: "hsl(var(--chart-5))" },
  { country: "Others", sales: 6830, percentage: 5.4, color: "hsl(var(--muted))" },
]

interface GeographicBreakdownProps {
  loading?: boolean
}

export function GeographicBreakdown({ loading }: GeographicBreakdownProps) {
  if (loading) {
    return <ChartSkeleton />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="h-5 w-5" />
            <span>Geographic Breakdown</span>
          </CardTitle>
          <CardDescription>Sales distribution by country</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={geoData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="sales"
                  >
                    {geoData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Sales"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Country List */}
            <div className="space-y-4">
              {geoData.map((country, index) => (
                <motion.div
                  key={country.country}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: country.color }} />
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{country.country}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">${country.sales.toLocaleString()}</div>
                    <Badge variant="secondary" className="text-xs">
                      {country.percentage}%
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
