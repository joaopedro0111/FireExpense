"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DateRangePicker } from "./date-range-picker";
import type { DateRange } from "react-day-picker";

type FiltersProps = {
  dateRange: DateRange | undefined;
  setDateRange: (dateRange: DateRange | undefined) => void;
  supplier: string;
  setSupplier: (supplier: string) => void;
  status: "all" | "paid" | "pending";
  setStatus: (status: "all" | "paid" | "pending") => void;
  uniqueSuppliers: string[];
};

export function Filters({
  dateRange,
  setDateRange,
  supplier,
  setSupplier,
  status,
  setStatus,
  uniqueSuppliers,
}: FiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <DateRangePicker date={dateRange} onDateChange={setDateRange} />
      <Select value={supplier} onValueChange={setSupplier}>
        <SelectTrigger>
          <SelectValue placeholder="Filtrar por fornecedor..." />
        </SelectTrigger>
        <SelectContent>
          {uniqueSuppliers.map((s) => (
            <SelectItem key={s} value={s}>
              {s === "all" ? "Todos Fornecedores" : s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={status} onValueChange={(value: "all" | "paid" | "pending") => setStatus(value)}>
        <SelectTrigger>
          <SelectValue placeholder="Filtrar por status..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos Status</SelectItem>
          <SelectItem value="pending">Pendente</SelectItem>
          <SelectItem value="paid">Pago</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
