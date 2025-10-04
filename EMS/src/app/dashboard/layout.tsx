'use client';

import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { Header } from "@/components/dashboard/header";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // In a real app, the defaultOpen state would be determined by user cookie preference.
    const sidebarOpen = true; 

    return (
        <SidebarProvider defaultOpen={sidebarOpen}>
            <AppSidebar />
            <div className="flex flex-1 flex-col">
                <Header />
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </SidebarProvider>
    );
}
