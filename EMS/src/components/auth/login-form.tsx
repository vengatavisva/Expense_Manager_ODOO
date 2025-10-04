'use client';

import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export function LoginForm() {
    const router = useRouter();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        
        // Simulate a successful login
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        toast({
            title: "Login Successful (Mock)",
            description: "Redirecting to your dashboard...",
        });

        router.push('/dashboard');

        setLoading(false);
    }

  return (
    <form onSubmit={handleSubmit}>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Welcome Back!</CardTitle>
        <CardDescription>Enter your credentials to access your account.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="m@example.com" required />
        </div>
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" prefetch={false} className="text-sm text-primary hover:underline">
                    Forgot password?
                </Link>
            </div>
          <Input id="password" name="password" type="password" required />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button className="w-full" type="submit" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign In
        </Button>
        <div className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/signup" prefetch={false} className="text-primary hover:underline">
                Sign up
            </Link>
        </div>
      </CardFooter>
    </form>
  );
}
