
import type { Metadata } from "next"
import { Suspense } from "react"
import { DollarSign, ShoppingCart, Users, TrendingUp } from "lucide-react"
import { KPICard } from "@/components/dashboard/KPICard"
import { SalesChart } from "@/components/dashboard/SalesChart"
import { TopProductsTable } from "@/components/dashboard/TopProductsTable"
import { RecentOrders } from "@/components/dashboard/RecentOrders"
import { LowStockAlert } from "@/components/dashboard/LowStockAlert"
import { CardSkeleton } from "@/components/shared/Skeleton"

export const metadata: Metadata = {
  title: "Dashboard | Admin",
  description: "Admin dashboard overview",
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your admin dashboard. Here's what's happening with your business today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={<CardSkeleton />}>
          <KPICard
            title="Total Revenue"
            value="$45,231.89"
            change="+20.1% from last month"
            changeType="positive"
            icon="dollar-sign"
          />
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <KPICard
            title="Orders"
            value="+2,350"
            change="+180.1% from last month"
            changeType="positive"
            icon="shopping-cart"
          />
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <KPICard title="Customers" value="+12,234" change="+19% from last month" changeType="positive" icon="users" />
        </Suspense>
        <Suspense fallback={<CardSkeleton />}>
          <KPICard
            title="Conversion Rate"
            value="3.2%"
            change="-0.4% from last month"
            changeType="negative"
            icon="trending-up"
          />
        </Suspense>
      </div>

      {/* Charts and Analytics */}
      <div className="grid gap-6 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <Suspense fallback={<CardSkeleton />}>
            <SalesChart />
          </Suspense>
        </div>
        <div className="lg:col-span-3">
          <Suspense fallback={<CardSkeleton />}>
            <TopProductsTable />
          </Suspense>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <Suspense fallback={<CardSkeleton />}>
            <RecentOrders />
          </Suspense>
        </div>
        <div className="lg:col-span-3">
          <Suspense fallback={<CardSkeleton />}>
            <LowStockAlert />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
