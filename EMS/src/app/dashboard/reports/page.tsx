import { GlassCard, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">Reports & Exports</h1>
                <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Export All Data
                </Button>
            </div>
            <GlassCard>
                <CardHeader>
                    <CardTitle>Company-wide Analytics</CardTitle>
                    <CardDescription>Generate and export detailed expense reports.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Advanced reporting tools will be available here.</p>
                </CardContent>
            </GlassCard>
        </div>
    );
}
