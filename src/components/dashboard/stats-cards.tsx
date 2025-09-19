"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DollarSign, CheckCircle, Clock } from "lucide-react";
import type { Expense } from "@/lib/types";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

type StatsCardsProps = {
  expenses: Expense[];
  onCardClick: (status: "all" | "paid" | "pending") => void;
};

export function StatsCards({ expenses, onCardClick }: StatsCardsProps) {
  const { total, paid, pending } = useMemo(() => {
    return expenses.reduce(
      (acc, expense) => {
        acc.total += expense.amount;
        if (expense.status === "paid") {
          acc.paid += expense.amount;
        } else {
          acc.pending += expense.amount;
        }
        return acc;
      },
      { total: 0, paid: 0, pending: 0 }
    );
  }, [expenses]);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card
        onClick={() => onCardClick("all")}
        className="cursor-pointer hover:bg-muted/50 transition-colors"
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Gastos Totais</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(total)}</div>
          <p className="text-xs text-muted-foreground">
            Total de despesas no período
          </p>
        </CardContent>
      </Card>
      <Card
        onClick={() => onCardClick("paid")}
        className="cursor-pointer hover:bg-muted/50 transition-colors"
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Despesas Pagas</CardTitle>
          <CheckCircle className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(paid)}</div>
          <p className="text-xs text-muted-foreground">
            Total de despesas pagas
          </p>
        </CardContent>
      </Card>
      <Card
        onClick={() => onCardClick("pending")}
        className="cursor-pointer hover:bg-muted/50 transition-colors"
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Despesas Pendentes
          </CardTitle>
          <Clock className="h-4 w-4 text-amber-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(pending)}</div>
          <p className="text-xs text-muted-foreground">
            Total de despesas a pagar
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
