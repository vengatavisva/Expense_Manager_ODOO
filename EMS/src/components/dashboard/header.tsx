'use client'

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Search, LogOut } from "lucide-react";
import Link from "next/link";
import { Input } from "../ui/input";
import { usePathname, useRouter } from "next/navigation";
import type { User } from "@/lib/types";
import { mockUsers } from "@/lib/data";


function getPageTitle(pathname: string) {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length === 1 && parts[0] === 'dashboard') {
      return 'Dashboard';
    }
    if (parts.length > 1) {
      return parts[parts.length - 1]
        .replace(/-/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase());
    }
    return 'Dashboard';
}

export function Header() {
    const pathname = usePathname();
    const router = useRouter();
    const title = getPageTitle(pathname);

    // Using mock user for demonstration
    const user: User | undefined = mockUsers[0]; // Simulating Admin user
    const isLoading = false;

    const handleLogout = async () => {
        router.push('/login');
    }

    return (
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-lg px-4 sm:px-6">
            <div className="lg:hidden">
              <SidebarTrigger />
            </div>

            <h1 className="text-xl font-semibold font-headline hidden md:block">{title}</h1>

            <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
                <form className="ml-auto flex-1 sm:flex-initial">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search expenses..."
                            className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
                        />
                    </div>
                </form>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Toggle notifications</span>
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="secondary" size="icon" className="rounded-full" disabled={isLoading}>
                             {isLoading ? (
                                <Avatar className="h-8 w-8 bg-muted animate-pulse" />
                            ) : (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={user?.avatarUrl} alt={`${user?.firstName} ${user?.lastName}`} />
                                <AvatarFallback>{user?.firstName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            )}
                            <span className="sr-only">Toggle user menu</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {user && (
                        <DropdownMenuLabel>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">{user.firstName} {user.lastName}</p>
                                <p className="text-xs leading-none text-muted-foreground">
                                {user.email}
                                </p>
                            </div>
                        </DropdownMenuLabel>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild><Link href="/dashboard/settings">Settings</Link></DropdownMenuItem>
                        <DropdownMenuItem>Support</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Logout</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
