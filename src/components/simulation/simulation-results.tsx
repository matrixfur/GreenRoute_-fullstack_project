import type { FullSimulationResponse } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiCard } from "../dashboard/kpi-card";
import { Bot, CheckCircle, DollarSign, ListOrdered, Percent, XCircle, Fuel } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface SimulationResultsProps {
  results: FullSimulationResponse;
}

export function SimulationResults({ results }: SimulationResultsProps) {
  const { simulationResult, aiSuggestions } = results;
  const { kpis, orders } = simulationResult;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Simulation Complete</CardTitle>
          <CardDescription>Here is the summary of the logistics simulation.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <KpiCard title="Total Profit" value={`₹${kpis.totalProfit.toLocaleString()}`} description="Net profit after all costs" Icon={DollarSign} />
            <KpiCard title="Efficiency Score" value={`${kpis.efficiencyScore}%`} description="On-time delivery rate" Icon={Percent} />
            <KpiCard title="On-Time Orders" value={kpis.onTimeCount} description="Orders delivered successfully" Icon={CheckCircle} />
            <KpiCard title="Late Orders" value={kpis.lateCount} description="Orders with penalties" Icon={XCircle} />
            <KpiCard title="Total Orders" value={kpis.totalOrders} description="Total orders in simulation" Icon={ListOrdered} />
            <KpiCard title="Total Fuel Cost" value={`₹${kpis.fuelCostTotal.toLocaleString()}`} description="Total fuel expenses" Icon={Fuel} />
          </div>
        </CardContent>
      </Card>

      {aiSuggestions && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-start gap-4">
            <div className="bg-primary/10 p-2 rounded-full">
                <Bot className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="font-headline text-primary">AI Optimization Suggestions</CardTitle>
              <CardDescription className="text-foreground/80">Suggestions to improve your next simulation run.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap font-body text-sm leading-relaxed">{aiSuggestions}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Per-Order Breakdown</CardTitle>
          <CardDescription>Detailed results for each order in the simulation.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Profit (₹)</TableHead>
                <TableHead className="text-right">Delivery Time (min)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id.toUpperCase()}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>
                    <Badge variant={order.status === 'On Time' ? 'default' : 'destructive'} className={order.status === 'On Time' ? 'bg-green-600' : ''}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className={`text-right font-mono ${order.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {order.profit.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">{order.deliveryTime}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
