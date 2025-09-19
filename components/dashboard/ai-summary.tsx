"use client";

import { useState } from "react";
import { generateExpenseSummary } from "@/ai/flows/generate-expense-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Expense } from "@/lib/types";
import { Sparkles, Bot } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AiSummary({
  expenses,
  period,
}: {
  expenses: Expense[];
  period: string;
}) {
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    if (expenses.length === 0) {
      toast({
        variant: "destructive",
        title: "Nenhuma despesa",
        description: "Não há dados de despesa no período selecionado para gerar um resumo.",
      });
      return;
    }
    
    setIsLoading(true);
    setSummary("");
    try {
      const result = await generateExpenseSummary({
        period,
        expensesData: JSON.stringify(
          expenses.map((e) => ({ ...e, date: e.date.toISOString() }))
        ),
      });
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erro de IA",
        description: "Falha ao gerar o resumo. Tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" />
          <CardTitle className="text-xl">Resumo com IA</CardTitle>
        </div>
        <Button onClick={handleGenerateSummary} disabled={isLoading}>
          {isLoading ? (
            "Analisando..."
          ) : (
            <>
              <Bot className="mr-2 h-4 w-4" />
              Gerar Análise
            </>
          )}
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {!isLoading && !summary && (
          <p className="text-sm text-muted-foreground">
            Clique no botão para gerar uma análise inteligente e um resumo de suas despesas no período selecionado.
          </p>
        )}
        {summary && <p className="text-sm whitespace-pre-wrap font-mono bg-secondary/50 p-4 rounded-md">{summary}</p>}
      </CardContent>
    </Card>
  );
}
