"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { kpiData } from "@/lib/data";
import {
  DollarSign,
  Users,
  UserCheck,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const icons = {
  totalRevenue: DollarSign,
  totalUsers: Users,
  activeUsers: UserCheck,
  conversionRate: TrendingUp,
};

const formatValue = (key: string, value: number) => {
  if (key === "totalRevenue") return `$${(value / 1000).toFixed(1)}k`;
  if (key === "conversionRate") return `${value}%`;
  return value.toLocaleString();
};

export function KpiCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {(Object.entries(kpiData) as [keyof typeof kpiData, (typeof kpiData)[keyof typeof kpiData]][]).map(
        ([key, data]) => {
          const Icon = icons[key];
          const isPositive = data.change >= 0;
          return (
            <Card key={key}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {data.label}
                </CardTitle>
                <div className="rounded-md bg-primary/10 p-2">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatValue(key, data.value)}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  {isPositive ? (
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      isPositive ? "text-emerald-500" : "text-red-500"
                    }`}
                  >
                    {isPositive ? "+" : ""}
                    {data.change}%
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        }
      )}
    </div>
  );
}
