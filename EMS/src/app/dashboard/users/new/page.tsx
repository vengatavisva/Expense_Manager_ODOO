import { AddUserForm } from "@/components/admin/add-user-form";
import { GlassCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/glass-card";

export default function NewUserPage() {
  return (
    <div className="max-w-4xl mx-auto">
        <GlassCard>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Add New User</CardTitle>
                <CardDescription>Fill out the form below to add a new user to your organization.</CardDescription>
            </CardHeader>
            <CardContent>
                <AddUserForm />
            </CardContent>
        </GlassCard>
    </div>
  );
}
