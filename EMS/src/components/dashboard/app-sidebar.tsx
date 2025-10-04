'use client'

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar"
import {
  Home,
  FileText,
  CheckSquare,
  Users,
  BarChart2,
  Settings,
  LogOut,
  FilePlus,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "../ui/button"
import type { User } from "@/lib/types"
import { mockUsers } from "@/lib/data"

const commonLinks = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
];

const employeeLinks = [
  { href: "/dashboard/submit-expense", label: "Submit Expense", icon: FilePlus },
  { href: "/dashboard/history", label: "Expense History", icon: FileText },
];

const managerLinks = [
  ...employeeLinks,
  { href: "/dashboard/approvals", label: "Approvals", icon: CheckSquare },
];

const adminLinks = [
  ...managerLinks,
  { href: "/dashboard/users", label: "User Management", icon: Users },
  { href: "/dashboard/reports", label: "Reports", icon: BarChart2 },
];

const getNavLinks = (role?: string) => {
  switch (role) {
    case 'Admin':
      return adminLinks;
    case 'Manager':
      return managerLinks;
    case 'Employee':
    default:
      return employeeLinks;
  }
}

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  
  // Using mock user for demonstration
  const user: User | undefined = mockUsers[0]; // Simulating Admin user
  const isLoading = false;

  const handleLogout = async () => {
    // Simulate logout
    router.push('/login');
  }

  const navLinks = [ ...commonLinks, ...getNavLinks(user?.role) ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-primary"
          >
            <path
              d="M16 3.5C9.09644 3.5 3.5 9.09644 3.5 16C3.5 22.9036 9.09644 28.5 16 28.5C22.9036 28.5 28.5 22.9036 28.5 16C28.5 9.09644 22.9036 3.5 16 3.5ZM19.535 13.5H12.5V11.5H21.5L19.535 13.5ZM12.465 18.5H19.5V20.5H10.5L12.465 18.5Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-headline text-xl font-bold">
            ExpensaFlow
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          {navLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === link.href}
                tooltip={link.label}
              >
                <Link href={link.href}>
                  <link.icon />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 flex flex-col gap-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/dashboard/settings'} tooltip="Settings">
              <Link href="/dashboard/settings"><Settings/><span>Settings</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
                <LogOut/><span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="border-t pt-4">
           {isLoading ? (
                <div className="flex items-center gap-3 p-2">
                    <Avatar className="h-9 w-9 bg-muted animate-pulse" />
                    <div className="space-y-2">
                        <div className="h-3 w-24 bg-muted rounded animate-pulse" />
                        <div className="h-3 w-32 bg-muted rounded animate-pulse" />
                    </div>
                </div>
           ) : user && (
            <Button variant="ghost" className="w-full justify-start items-center gap-3 p-2 h-auto">
                <Avatar className="h-9 w-9">
                    <AvatarImage src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
                    <AvatarFallback>{user.firstName?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="text-left">
                    <p className="font-semibold text-sm">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
            </Button>
            )}
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
