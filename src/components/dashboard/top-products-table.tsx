"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { topProducts } from "@/lib/data";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function TopProductsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Products</CardTitle>
        <CardDescription>Best performing products by revenue</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProducts.map((product, index) => (
            <div key={product.name} className="flex items-center gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-sm font-bold">
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{product.name}</p>
                <p className="text-xs text-muted-foreground">
                  {product.sales.toLocaleString()} sales
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">
                  ${(product.revenue / 1000).toFixed(1)}k
                </p>
                <div className="flex items-center justify-end gap-0.5">
                  {product.growth >= 0 ? (
                    <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                  )}
                  <span
                    className={`text-xs ${
                      product.growth >= 0
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}
                  >
                    {product.growth > 0 ? "+" : ""}
                    {product.growth}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
