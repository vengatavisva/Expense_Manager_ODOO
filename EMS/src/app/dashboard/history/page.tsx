import { ExpenseHistoryTable } from "@/components/expense/expense-history-table";
import { GlassCard, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/glass-card";
import { mockExpenses } from "@/lib/data";

export default function ExpenseHistoryPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Expense History</h1>
            <GlassCard>
                <CardHeader>
                    <CardTitle>All Your Expenses</CardTitle>
                    <CardDescription>A complete record of all your submitted expenses.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ExpenseHistoryTable expenses={mockExpenses} />
                </CardContent>
            </GlassCard>
        </div>
    );
}
