import { KpiCard } from "@/components/dashboard/kpi-card"
import { OverviewChart } from "@/components/dashboard/overview-chart"
import { StatusDonutChart } from "@/components/dashboard/status-donut-chart"
import { mockDrivers, mockOrders } from "@/lib/data"
import { DollarSign, CheckCircle, XCircle, Percent } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome Back!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a quick overview of your logistics performance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Profit"
          value="₹4,231"
          description="+20.1% from last month"
          Icon={DollarSign}
        />
        <KpiCard
          title="Efficiency Score"
          value="84%"
          description="On-time delivery rate"
          Icon={Percent}
        />
        <KpiCard
          title="On-Time Deliveries"
          value={`+${mockOrders.filter(o => o.value > 1000).length * 2}`}
          description="Total orders completed on time"
          Icon={CheckCircle}
        />
        <KpiCard
          title="Late Deliveries"
          value={`+${mockDrivers.filter(d => d.hoursWorkedPreviousDay > 8).length}`}
          description="Deliveries delayed >10 mins"
          Icon={XCircle}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <OverviewChart />
        </div>
        <div className="lg:col-span-2">
          <StatusDonutChart />
        </div>
      </div>
    </div>
  )
}
