import { Button } from "@/components/ui/button";
import { GlassCard, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/glass-card";
import { ArrowUpRight, CheckCircle, Clock, FilePlus, XCircle } from "lucide-react";
import Link from "next/link";
import { ExpenseHistoryTable } from "../expense/expense-history-table";
import { mockExpenses } from "@/lib/data";
import type { User } from "@/lib/types";

interface EmployeeDashboardProps {
    user: User;
}

export function EmployeeDashboard({ user }: EmployeeDashboardProps) {
  const totalSpent = mockExpenses.reduce((sum, exp) => sum + (exp.currency === 'USD' ? exp.amount : exp.amount * 1.1), 0);
  const pendingCount = mockExpenses.filter(e => e.status === 'Pending').length;
  const approvedCount = mockExpenses.filter(e => e.status === 'Approved').length;
  const rejectedCount = mockExpenses.filter(e => e.status === 'Rejected').length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <GlassCard>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent (USD)</CardTitle>
            <span className="text-muted-foreground">$</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
        </GlassCard>
        <GlassCard>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
            <p className="text-xs text-muted-foreground">expenses awaiting approval</p>
          </CardContent>
        </GlassCard>
        <GlassCard>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{approvedCount}</div>
            <p className="text-xs text-muted-foreground">expenses approved this month</p>
          </CardContent>
        </GlassCard>
        <GlassCard>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rejectedCount}</div>
            <p className="text-xs text-muted-foreground">expenses rejected this month</p>          
          </CardContent>
        </GlassCard>
      </div>

      <GlassCard className="flex flex-col sm:flex-row items-center justify-between p-6">
        <div>
          <h3 className="text-xl font-semibold font-headline">Have a new expense?</h3>
          <p className="text-muted-foreground mt-1">Submit it now for quick reimbursement.</p>
        </div>
        <Button asChild className="mt-4 sm:mt-0">
          <Link href="/dashboard/submit-expense">
            <FilePlus className="mr-2 h-4 w-4" />
            Submit Expense
          </Link>
        </Button>
      </GlassCard>
      
      <GlassCard>
        <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
                <CardTitle>Recent Expenses</CardTitle>
                <CardDescription>Here's a list of your most recent expenses.</CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="/dashboard/history">
                    View All
                    <ArrowUpRight className="h-4 w-4" />
                </Link>
            </Button>
        </CardHeader>
        <CardContent>
            <ExpenseHistoryTable expenses={mockExpenses.slice(0, 5)} />
        </CardContent>
      </GlassCard>

    </div>
  );
}
