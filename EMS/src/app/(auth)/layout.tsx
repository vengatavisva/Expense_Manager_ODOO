import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>

      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
            <Link href="/" className="flex items-center gap-2 justify-center">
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
                <span className="font-headline text-3xl font-bold">
                    ExpensaFlow
                </span>
            </Link>
        </div>
        <GlassCard>
            {children}
        </GlassCard>
      </div>
    </div>
  );
}
