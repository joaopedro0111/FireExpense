"use client";

import { useState } from "react";
import type { Expense } from "@/lib/types";
import { initialExpenses } from "@/lib/data";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { ExpenseList } from "@/components/dashboard/expense-list";
import { Filters } from "@/components/dashboard/filters";
import { TimelineChart } from "@/components/dashboard/timeline-chart";
import { SupplierChart } from "@/components/dashboard/supplier-chart";
import { AiSummary } from "@/components/dashboard/ai-summary";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { addDays, startOfDay } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: addDays(new Date(), -30),
    to: new Date(),
  });
  const [supplier, setSupplier] = useState<string>("all");
  const [status, setStatus] = useState<"all" | "paid" | "pending">("all");

  const addExpense = (newExpenseData: Omit<Expense, "id" | "status">) => {
    const newExpense: Expense = {
      ...newExpenseData,
      id: `exp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      status: "pending",
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const toggleExpenseStatus = (id: string, newStatus: 'paid' | 'pending') => {
    setExpenses((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, status: newStatus } : exp))
    );
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };
  
  const handleCardClick = (newStatus: "all" | "paid" | "pending") => {
    setStatus(newStatus);
  };

  const filteredExpenses = expenses.filter((expense) => {
    const expenseDate = startOfDay(expense.date);
    const fromDate = dateRange?.from ? startOfDay(dateRange.from) : null;
    const toDate = dateRange?.to ? startOfDay(dateRange.to) : null;

    if (fromDate && expenseDate < fromDate) return false;
    if (toDate && expenseDate > toDate) return false;
    if (supplier !== "all" && expense.supplier !== supplier) return false;
    if (status !== "all" && expense.status !== status) return false;
    return true;
  });

  const uniqueSuppliers = ["all", ...new Set(expenses.map((e) => e.supplier))];
  const nextExpenseCode = `C-${(expenses.length + 1).toString().padStart(3, '0')}`;

  return (
    <DashboardLayout addExpense={addExpense} uniqueSuppliers={uniqueSuppliers} nextExpenseCode={nextExpenseCode}>
      <div className="flex-1 space-y-6 p-4 md:p-8 pt-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-2 md:space-y-0">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <div className="flex items-center space-x-2">
            <Button variant="outline" disabled>
              <Download className="mr-2 h-4 w-4" />
              Exportar (PDF)
            </Button>
            <Button variant="outline" disabled>
              <Download className="mr-2 h-4 w-4" />
              Exportar (Excel)
            </Button>
          </div>
        </div>

        <Filters
          dateRange={dateRange}
          setDateRange={setDateRange}
          supplier={supplier}
          setSupplier={setSupplier}
          status={status}
          setStatus={setStatus}
          uniqueSuppliers={uniqueSuppliers}
        />

        <StatsCards expenses={filteredExpenses} onCardClick={handleCardClick} />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-full lg:col-span-4">
            <CardHeader>
              <CardTitle>Evolução de Despesas</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <TimelineChart data={filteredExpenses} />
            </CardContent>
          </Card>
          <Card className="col-span-full lg:col-span-3">
            <CardHeader>
              <CardTitle>Despesas por Fornecedor</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <SupplierChart data={filteredExpenses} />
            </CardContent>
          </Card>
        </div>

        <AiSummary expenses={filteredExpenses} period={JSON.stringify(dateRange)} />

        <ExpenseList
          expenses={filteredExpenses}
          onToggleStatus={toggleExpenseStatus}
          onDelete={deleteExpense}
        />
      </div>
    </DashboardLayout>
  );
}
