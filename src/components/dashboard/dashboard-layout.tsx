"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LayoutDashboard, PlusCircle } from "lucide-react";
import { AddExpenseForm } from "@/components/dashboard/add-expense-form";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Expense } from "@/lib/types";

type DashboardLayoutProps = {
  children: React.ReactNode;
  addExpense: (expense: Omit<Expense, "id" | "status">) => void;
  uniqueSuppliers: string[];
  nextExpenseCode: string;
};

export default function DashboardLayout({
  children,
  addExpense,
  uniqueSuppliers,
  nextExpenseCode,
}: DashboardLayoutProps) {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <div className="p-2">
             <Button
                className="w-full"
                onClick={() => setSheetOpen(true)}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Despesa
              </Button>
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" isActive>
                <LayoutDashboard />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-10 w-10">
              <AvatarImage
                src={userAvatar?.imageUrl}
                alt="User avatar"
                data-ai-hint={userAvatar?.imageHint}
              />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground">
                Usuário
              </span>
              <span className="text-xs text-muted-foreground">
                usuario@email.com
              </span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
      <AddExpenseForm
        isOpen={isSheetOpen}
        setIsOpen={setSheetOpen}
        addExpense={addExpense}
        uniqueSuppliers={uniqueSuppliers}
        nextExpenseCode={nextExpenseCode}
      />
    </SidebarProvider>
  );
}
