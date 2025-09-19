export type Expense = {
  id: string;
  date: Date;
  amount: number;
  supplier: string;
  code: string;
  status: "paid" | "pending";
  observation?: string;
};
