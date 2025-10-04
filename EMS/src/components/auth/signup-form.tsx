'use client';

import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export function SignupForm() {
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const companyName = formData.get('companyName') as string;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        toast({
            title: "Account Created! (Mock)",
            description: `Your company account for ${companyName} has been created.`,
        });

        router.push('/dashboard');
        setLoading(false);
    }

  return (
    <form onSubmit={handleSubmit}>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Create Your Company Account</CardTitle>
        <CardDescription>Start managing your expenses in minutes. You'll be the administrator.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name</Label>
          <Input id="companyName" name="companyName" type="text" placeholder="Acme Inc." required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">Your Full Name</Label>
          <Input id="name" name="name" type="text" placeholder="John Doe" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Your Email</Label>
          <Input id="email" name="email" type="email" placeholder="john@acme.com" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required minLength={6} />
        </div>
         <div className="space-y-2">
          <Label htmlFor="currency">Default Currency</Label>
            <Select name="currency" defaultValue="USD">
                <SelectTrigger id="currency">
                    <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="USD">USD - United States Dollar</SelectItem>
                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                    <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button className="w-full" type="submit" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Company
        </Button>
        <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" prefetch={false} className="text-primary hover:underline">
                Sign in
            </Link>
        </div>
      </CardFooter>
    </form>
  );
}
