import { ApprovalsList } from "@/components/expense/approvals-list";
import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";
import { mockApprovals } from "@/lib/data";

export default function ApprovalsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Pending Approvals</h1>
            <GlassCard>
                <CardHeader>
                    <CardTitle>Expenses to Review</CardTitle>
                    <CardDescription>The following expenses from your team are awaiting your approval.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ApprovalsList approvals={mockApprovals} />
                </CardContent>
            </GlassCard>
        </div>
    );
}
