import { ApprovalsList } from "../expense/approvals-list";
import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/glass-card";
import { TeamSpendChart } from "../charts";
import { mockApprovals } from "@/lib/data";
import type { User } from "@/lib/types";

interface ManagerDashboardProps {
    user: User;
}

export function ManagerDashboard({ user }: ManagerDashboardProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <GlassCard>
            <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>You have {mockApprovals.length} expenses to review.</CardDescription>
            </CardHeader>
            <CardContent>
                <ApprovalsList approvals={mockApprovals} />
            </CardContent>
        </GlassCard>
      </div>
      <div className="space-y-6">
        <GlassCard>
            <CardHeader>
                <CardTitle>Team Spending</CardTitle>
                <CardDescription>Breakdown of your team's expenses by category this month.</CardDescription>
            </CardHeader>
            <CardContent>
                <TeamSpendChart />
            </CardContent>
        </GlassCard>
      </div>
    </div>
  );
}
