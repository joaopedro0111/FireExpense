"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar as CalendarIcon, Loader2, Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import type { Expense } from "@/lib/types";

const expenseSchema = z.object({
  code: z.string().min(1, "Código é obrigatório."),
  supplier: z.string().min(1, "Fornecedor é obrigatório."),
  amount: z.coerce.number().positive("O valor deve ser positivo."),
  date: z.date({ required_error: "Data é obrigatória." }),
  observation: z.string().optional(),
});

type AddExpenseFormProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  addExpense: (expense: Omit<Expense, "id" | "status">) => void;
  uniqueSuppliers: string[];
  nextExpenseCode: string;
};

export function AddExpenseForm({
  isOpen,
  setIsOpen,
  addExpense,
  uniqueSuppliers,
  nextExpenseCode,
}: AddExpenseFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof expenseSchema>>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      supplier: "",
      amount: undefined,
      code: nextExpenseCode,
      date: new Date(),
      observation: "",
    },
  });

  React.useEffect(() => {
    if (isOpen) {
      form.reset({
        supplier: "",
        amount: undefined,
        code: nextExpenseCode,
        date: new Date(),
        observation: "",
      });
    }
  }, [isOpen, nextExpenseCode, form]);


  const onSubmit = (values: z.infer<typeof expenseSchema>) => {
    addExpense(values);
    toast({
      title: "Sucesso!",
      description: "Despesa adicionada.",
    });
    setIsOpen(false);
  };
  
  const suppliersForCombobox = uniqueSuppliers.filter(s => s !== 'all').map(s => ({label: s, value: s}));
  const [commandValue, setCommandValue] = React.useState('');


  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Adicionar Nova Despesa</SheetTitle>
          <SheetDescription>
            Preencha os detalhes da despesa abaixo.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 py-6"
          >
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Código da Despesa</FormLabel>
                  <FormControl>
                    <Input {...field} readOnly className="bg-muted"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="supplier"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Fornecedor</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "w-full justify-between",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value
                            ? suppliersForCombobox.find(
                                (s) => s.value === field.value
                              )?.label
                            : "Selecione ou crie um fornecedor"}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                       <Command value={commandValue} onValueChange={setCommandValue}>
                        <CommandInput placeholder="Procurar ou criar fornecedor..." />
                        <CommandList>
                          <CommandEmpty>
                             <CommandItem
                                onSelect={() => {
                                  form.setValue("supplier", commandValue);
                                  setCommandValue('');
                                }}
                              >
                                Criar "{commandValue}"
                              </CommandItem>
                          </CommandEmpty>
                          <CommandGroup>
                            {suppliersForCombobox.map((s) => (
                              <CommandItem
                                value={s.label}
                                key={s.value}
                                onSelect={() => {
                                  form.setValue("supplier", s.value)
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    s.value === field.value
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {s.label}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valor</FormLabel>
                  <FormControl>
                    <div className="relative">
                       <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                        R$
                      </span>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        className="pl-9"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Data</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP", { locale: ptBR })
                          ) : (
                            <span>Escolha uma data</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date > new Date() || date < new Date("1900-01-01")
                        }
                        initialFocus
                        locale={ptBR}
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="observation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observação</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Adicione uma observação (opcional)"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter>
              <Button
                variant="outline"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                }}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Salvar Despesa
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
