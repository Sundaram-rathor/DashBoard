"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { DollarSign,ShoppingCart, Users,TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/shared/Skeleton"

const icons = {
  "dollar-sign": DollarSign,
  "shopping-cart": ShoppingCart,
  "users": Users,
  "trending-up": TrendingUp
}

interface KPICardProps {
  title: string
  value: string | number
  change: string
  changeType: "positive" | "negative" | "neutral"
  icon: string 
  loading?: boolean
}

export function KPICard({ title, value, change, changeType, icon, loading }: KPICardProps) {
  if (loading) {
    return (
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-[120px] mb-2" />
          <Skeleton className="h-4 w-[80px]" />
        </CardContent>
      </Card>
    )
  }

  const changeColor = {
    positive: "text-green-600 dark:text-green-400",
    negative: "text-red-600 dark:text-red-400",
    neutral: "text-muted-foreground",
  }[changeType]

  const Icon: LucideIcon = icons[icon];

  return (
   

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {typeof icon == "string" ? (
            <Icon className="h-4 w-4" />
          ) : (
            "nothing"
          )}
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          <p className={`text-xs ${changeColor}`}>{change}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
