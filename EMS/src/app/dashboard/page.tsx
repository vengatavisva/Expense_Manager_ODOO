'use client';

import { EmployeeDashboard } from "@/components/dashboard/employee-dashboard";
import { ManagerDashboard } from "@/components/dashboard/manager-dashboard";
import { AdminDashboard } from "@/components/dashboard/admin-dashboard";
import type { User } from "@/lib/types";
import { mockUsers } from "@/lib/data";

export default function DashboardPage() {
    // For demonstration, we'll cycle through roles. In a real app, this would come from the logged-in user.
    const user: User | undefined = mockUsers[0]; // Simulating the Admin user
    // const user: User | undefined = mockUsers[1]; // Simulating the Manager user
    // const user: User | undefined = mockUsers[2]; // Simulating the Employee user


    if (!user) {
        return <div className="text-center text-muted-foreground">Could not load user data.</div>
    }

    const renderDashboard = () => {
        switch (user.role) {
            case 'Admin':
                return <AdminDashboard user={user} />;
            case 'Manager':
                return <ManagerDashboard user={user} />;
            case 'Employee':
            default:
                return <EmployeeDashboard user={user} />;
        }
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Welcome back, {user.firstName}!</h1>
            {renderDashboard()}
        </div>
    );
}
