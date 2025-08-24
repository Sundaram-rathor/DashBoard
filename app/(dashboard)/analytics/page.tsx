import type { Metadata } from "next"
import { Suspense } from "react"
import { SalesAnalytics } from "@/components/analytics/SalesAnalytics"
import { ProductPerformance } from "@/components/analytics/ProductPerformance"
import { GeographicBreakdown } from "@/components/analytics/GeographicBreakdown"
import { CohortAnalysis } from "@/components/analytics/CohortAnalysis"
import { ChartSkeleton, CardSkeleton } from "@/components/shared/Skeleton"
import { Button } from "@/components/ui/button"
import { Download, FileText, BarChart3 } from "lucide-react"

export const metadata: Metadata = {
  title: "Analytics | Admin",
  description: "Comprehensive analytics and reporting dashboard",
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into your business performance with detailed analytics and reporting.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={<CardSkeleton />}>
          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium">Total Revenue</h3>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">$128,450</div>
            <p className="text-xs text-green-600">+12.5% from last month</p>
          </div>
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium">Conversion Rate</h3>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">3.24%</div>
            <p className="text-xs text-green-600">+0.3% from last month</p>
          </div>
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium">Avg Order Value</h3>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">$89.50</div>
            <p className="text-xs text-red-600">-2.1% from last month</p>
          </div>
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium">Customer LTV</h3>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold">$425.80</div>
            <p className="text-xs text-green-600">+8.2% from last month</p>
          </div>
        </Suspense>
      </div>

      {/* Sales Analytics */}
      <Suspense fallback={<ChartSkeleton />}>
        <SalesAnalytics />
      </Suspense>

      {/* Product Performance and Geographic Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Suspense fallback={<ChartSkeleton />}>
          <ProductPerformance />
        </Suspense>
        <Suspense fallback={<ChartSkeleton />}>
          <GeographicBreakdown />
        </Suspense>
      </div>

      {/* Cohort Analysis */}
      <Suspense fallback={<ChartSkeleton />}>
        <CohortAnalysis />
      </Suspense>
    </div>
  )
}
