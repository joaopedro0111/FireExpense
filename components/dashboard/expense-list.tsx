"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Trash2, Check, X } from "lucide-react";
import type { Expense } from "@/lib/types";
import { format } from "date-fns";
import { ptBR } from 'date-fns/locale';

type ExpenseListProps = {
  expenses: Expense[];
  onToggleStatus: (id: string, newStatus: 'paid' | 'pending') => void;
  onDelete: (id: string) => void;
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

export function ExpenseList({
  expenses,
  onToggleStatus,
  onDelete,
}: ExpenseListProps) {
  return (
    <div className="rounded-lg border shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Status</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Fornecedor</TableHead>
            <TableHead>Código</TableHead>
            <TableHead className="text-right">Valor</TableHead>
            <TableHead className="w-[50px] text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center">
                Nenhuma despesa encontrada.
              </TableCell>
            </TableRow>
          ) : (
            expenses.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell>
                  <Badge
                    variant={
                      expense.status === "paid" ? "default" : "secondary"
                    }
                    className={
                      expense.status === "paid"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200"
                    }
                  >
                    {expense.status === "paid" ? "Pago" : "Pendente"}
                  </Badge>
                </TableCell>
                <TableCell>{format(expense.date, 'dd/MM/yyyy', { locale: ptBR })}</TableCell>
                <TableCell className="font-medium">{expense.supplier}</TableCell>
                <TableCell>{expense.code}</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(expense.amount)}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Abrir menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {expense.status === "pending" ? (
                        <DropdownMenuItem
                          onClick={() => onToggleStatus(expense.id, "paid")}
                        >
                          <Check className="mr-2 h-4 w-4" />
                          Marcar como pago
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem
                          onClick={() => onToggleStatus(expense.id, "pending")}
                        >
                           <X className="mr-2 h-4 w-4" />
                          Estornar (marcar pendente)
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem
                        className="text-red-600 focus:text-red-600"
                        onClick={() => onDelete(expense.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
