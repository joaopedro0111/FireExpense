"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { Expense } from "@/lib/types";
import { useMemo } from "react";
import {
  ChartContainer,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

const chartConfig = {
  amount: {
    label: "Gasto",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export function SupplierChart({ data }: { data: Expense[] }) {
  const chartData = useMemo(() => {
    const supplierTotals = data.reduce((acc, expense) => {
      if (!acc[expense.supplier]) {
        acc[expense.supplier] = 0;
      }
      acc[expense.supplier] += expense.amount;
      return acc;
    }, {} as { [key: string]: number });

    return Object.entries(supplierTotals)
      .map(([supplier, amount]) => ({ supplier, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5); // Show top 5 suppliers
  }, [data]);

  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <ResponsiveContainer>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 20, bottom: 0 }}
        >
          <CartesianGrid horizontal={false} />
          <YAxis
            dataKey="supplier"
            type="category"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            width={120}
            tickFormatter={(value) => value.length > 15 ? `${value.substring(0,15)}...` : value}
          />
          <XAxis dataKey="amount" type="number" hide />
          <Tooltip
            cursor={{ fill: "hsl(var(--muted))" }}
            content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} indicator="dot" />}
          />
          <Bar
            dataKey="amount"
            radius={4}
            fill="var(--color-amount)"
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
