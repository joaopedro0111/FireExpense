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
import { format } from "date-fns";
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

const formatCurrencySimple = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const chartConfig = {
  amount: {
    label: "Despesas",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function TimelineChart({ data }: { data: Expense[] }) {
  const chartData = useMemo(() => {
    const sortedData = [...data].sort((a, b) => a.date.getTime() - b.date.getTime());
    const dailyExpenses: { [key: string]: number } = {};
    
    sortedData.forEach(expense => {
      const day = format(expense.date, "yyyy-MM-dd");
      if (!dailyExpenses[day]) {
        dailyExpenses[day] = 0;
      }
      dailyExpenses[day] += expense.amount;
    });

    return Object.keys(dailyExpenses).map(day => ({
      date: day,
      amount: dailyExpenses[day],
    })).slice(-30); // Show max 30 days for clarity
  }, [data]);

  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => format(new Date(value), "dd/MM")}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => formatCurrencySimple(value as number)}
            domain={[0, 'dataMax + 100']}
          />
          <Tooltip
            cursor={true}
            content={<ChartTooltipContent
              formatter={(value) => formatCurrency(value as number)}
              labelFormatter={(label) => format(new Date(label), "PPP")}
              indicator="dot"
             />}
          />
          <Bar
            dataKey="amount"
            fill="var(--color-amount)"
            radius={4}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
