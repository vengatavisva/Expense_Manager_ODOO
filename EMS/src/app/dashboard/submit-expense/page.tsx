import { ExpenseForm } from "@/components/expense/expense-form";
import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";

export default function SubmitExpensePage() {
  return (
    <div className="max-w-4xl mx-auto">
        <GlassCard>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Submit a New Expense</CardTitle>
                <CardDescription>Fill out the details below. Upload a receipt to use AI autofill.</CardDescription>
            </CardHeader>
            <CardContent>
                <ExpenseForm />
            </CardContent>
        </GlassCard>
    </div>
  );
}
