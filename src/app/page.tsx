"use client";

import { KpiCards } from "@/components/dashboard/kpi-cards";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { UserGrowthChart } from "@/components/dashboard/user-growth-chart";
import { TrafficSourcesChart } from "@/components/dashboard/traffic-sources-chart";
import { RecentOrdersTable } from "@/components/dashboard/recent-orders-table";
import { TopProductsTable } from "@/components/dashboard/top-products-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Download, CalendarDays } from "lucide-react";

export default function Home() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Welcome back, Alexandru. Here&apos;s your overview.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="30d">
            <SelectTrigger className="w-[140px] h-9">
              <CalendarDays className="h-3.5 w-3.5 mr-1.5" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="12m">Last 12 months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="h-9">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Export
          </Button>
        </div>
      </div>

      <KpiCards />

      <div className="grid gap-4 lg:grid-cols-3">
        <RevenueChart />
        <TrafficSourcesChart />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <RecentOrdersTable />
        <TopProductsTable />
      </div>

      <div className="grid gap-4 lg:grid-cols-1">
        <UserGrowthChart />
      </div>
    </div>
  );
}
