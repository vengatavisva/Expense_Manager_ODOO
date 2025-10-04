
'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Coins, FileCheck, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import placeholderImage from '@/lib/placeholder-images.json';
import { useEffect, useState } from 'react';

export default function Home() {
  const heroImage = placeholderImage.placeholderImages.find(
    (img) => img.id === 'hero-dashboard'
  );

  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <svg
              width="32"
              height="32"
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
            <span className="font-headline text-2xl font-bold">
              ExpensaFlow
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up Free</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 sm:py-28">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-bold tracking-tight">
            Effortless Expense Management
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Streamline your finances, automate approvals, and gain real-time
            insights with ExpensaFlow.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/signup">Get Started for Free</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Request a Demo</Link>
            </Button>
          </div>
          <div className="mt-16 max-w-4xl mx-auto">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={791}
                priority
                className="rounded-xl shadow-2xl ring-1 ring-border"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </section>
        <section className="bg-secondary py-20 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-headline font-bold">
                Why Choose ExpensaFlow?
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Everything you need to manage company expenses, in one place.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 text-center">
                <div className="inline-block bg-primary/10 text-primary p-3 rounded-lg">
                  <Coins className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-xl font-headline font-semibold">
                  Automated Submissions
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Our AI-powered OCR extracts data from receipts instantly,
                  saving you time and reducing errors.
                </p>
              </Card>
              <Card className="p-8 text-center">
                <div className="inline-block bg-primary/10 text-primary p-3 rounded-lg">
                  <FileCheck className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-xl font-headline font-semibold">
                  Flexible Approval Workflows
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Create custom multi-level approval chains to match your
                  company's structure perfectly.
                </p>
              </Card>
              <Card className="p-8 text-center">
                <div className="inline-block bg-primary/10 text-primary p-3 rounded-lg">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-xl font-headline font-semibold">
                  Powerful Analytics
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Get a clear view of your company's spending with insightful,
                  role-based dashboards.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {year} ExpensaFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}
