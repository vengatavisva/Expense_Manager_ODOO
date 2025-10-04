import { GlassCard, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../ui/glass-card";
import { CompanySpendChart, SpendOverTimeChart } from "../charts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { mockUsers, mockExpenses } from "@/lib/data";
import { MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "../ui/dropdown-menu";
import type { User } from "@/lib/types";

interface AdminDashboardProps {
    user: User;
}

export function AdminDashboard({ user }: AdminDashboardProps) {
    const totalSpend = mockExpenses.reduce((sum, exp) => sum + (exp.currency === 'USD' ? exp.amount : exp.amount * 1.1), 0);
    const pendingCount = mockExpenses.filter(e => e.status === 'Pending').length;

    return (
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                <GlassCard>
                    <CardHeader className="pb-2">
                        <CardDescription>Total Spend</CardDescription>
                        <CardTitle className="text-4xl">${totalSpend.toLocaleString()}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-muted-foreground">+25% from last week</div>
                    </CardContent>
                    <CardFooter>
                        <SpendOverTimeChart />
                    </CardFooter>
                </GlassCard>
                <GlassCard>
                    <CardHeader className="pb-2">
                        <CardDescription>Spend by Category</CardDescription>
                         <CardTitle className="text-4xl">Categories</CardTitle>
                    </CardHeader>
                     <CardContent className="pb-0">
                        <CompanySpendChart />
                    </CardContent>
                </GlassCard>
                 <GlassCard>
                    <CardHeader className="pb-2">
                        <CardDescription>Total Users</CardDescription>
                        <CardTitle className="text-4xl">{mockUsers.length}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-muted-foreground">+1 from last month</div>
                    </CardContent>
                </GlassCard>
                 <GlassCard>
                    <CardHeader className="pb-2">
                        <CardDescription>Pending Expenses</CardDescription>
                        <CardTitle className="text-4xl">{pendingCount}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-muted-foreground">{pendingCount} new this week</div>
                    </CardContent>
                </GlassCard>
            </div>
            <GlassCard>
                <CardHeader>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage your company's users and their roles.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockUsers.slice(0, 5).map(user => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
                                                <AvatarFallback>{user.firstName.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{user.firstName} {user.lastName}</p>
                                                <p className="text-sm text-muted-foreground">{user.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={user.role === 'Admin' ? 'default' : user.role === 'Manager' ? 'secondary' : 'outline'}>
                                            {user.role}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                                <DropdownMenuItem>View Expenses</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </GlassCard>
        </div>
    );
}
