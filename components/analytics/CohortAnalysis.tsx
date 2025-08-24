"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartSkeleton } from "@/components/shared/Skeleton"
import { Users, Calendar } from "lucide-react"

const cohortData = [
  {
    cohort: "Jan 2024",
    size: 1250,
    retention: [100, 85, 72, 65, 58, 52, 48],
  },
  {
    cohort: "Feb 2024",
    size: 1180,
    retention: [100, 88, 75, 68, 61, 55],
  },
  {
    cohort: "Mar 2024",
    size: 1420,
    retention: [100, 82, 69, 62, 56],
  },
  {
    cohort: "Apr 2024",
    size: 1350,
    retention: [100, 86, 73, 66],
  },
  {
    cohort: "May 2024",
    size: 1580,
    retention: [100, 89, 76],
  },
  {
    cohort: "Jun 2024",
    size: 1680,
    retention: [100, 91],
  },
  {
    cohort: "Jul 2024",
    size: 1750,
    retention: [100],
  },
]

interface CohortAnalysisProps {
  loading?: boolean
}

export function CohortAnalysis({ loading }: CohortAnalysisProps) {
  if (loading) {
    return <ChartSkeleton />
  }

  const getRetentionColor = (rate: number) => {
    if (rate >= 80) return "bg-green-500"
    if (rate >= 60) return "bg-yellow-500"
    if (rate >= 40) return "bg-orange-500"
    return "bg-red-500"
  }

  const getRetentionIntensity = (rate: number) => {
    return Math.max(0.2, rate / 100)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
    >
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Cohort Analysis</span>
          </CardTitle>
          <CardDescription>Customer retention rates by acquisition month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Header */}
            <div className="grid grid-cols-9 gap-2 text-sm font-medium text-muted-foreground">
              <div>Cohort</div>
              <div>Size</div>
              <div>Month 0</div>
              <div>Month 1</div>
              <div>Month 2</div>
              <div>Month 3</div>
              <div>Month 4</div>
              <div>Month 5</div>
              <div>Month 6</div>
            </div>

            {/* Cohort Rows */}
            <div className="space-y-2">
              {cohortData.map((cohort, index) => (
                <motion.div
                  key={cohort.cohort}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="grid grid-cols-9 gap-2 items-center"
                >
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-sm">{cohort.cohort}</span>
                  </div>
                  <div className="text-sm font-medium">{cohort.size.toLocaleString()}</div>
                  {Array.from({ length: 7 }).map((_, monthIndex) => {
                    const rate = cohort.retention[monthIndex]
                    return (
                      <div key={monthIndex} className="flex justify-center">
                        {rate !== undefined ? (
                          <div
                            className={`w-12 h-8 rounded flex items-center justify-center text-xs font-medium text-white ${getRetentionColor(
                              rate,
                            )}`}
                            style={{
                              opacity: getRetentionIntensity(rate),
                            }}
                          >
                            {rate}%
                          </div>
                        ) : (
                          <div className="w-12 h-8 rounded bg-muted/30" />
                        )}
                      </div>
                    )
                  })}
                </motion.div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center space-x-6 pt-4 border-t">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-green-500" />
                <span className="text-sm text-muted-foreground">80%+ retention</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-yellow-500" />
                <span className="text-sm text-muted-foreground">60-79% retention</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-orange-500" />
                <span className="text-sm text-muted-foreground">40-59% retention</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-red-500" />
                <span className="text-sm text-muted-foreground">Below 40% retention</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
