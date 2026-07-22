import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Lock } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your PlumberPro account to manage bookings or your plumbing business profile.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-bg px-4 py-16 sm:px-6">
      <FadeIn className="w-full max-w-md">
        <div className="flex justify-center">
          <Link href="/">
            <Logo />
          </Link>
        </div>

        <div className="mt-8 rounded-card border border-line bg-white p-8 shadow-lift">
          <h1 className="text-xl font-extrabold tracking-tight text-ink">Welcome back</h1>
          <p className="mt-1 text-sm text-ink-soft">Log in to manage your bookings or business profile.</p>

          <form className="mt-6 space-y-4" aria-label="Log in form">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                Email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
                <Input id="email" type="email" required placeholder="you@example.com" className="pl-10" />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-semibold text-ink-soft">
                  Password
                </label>
                <Link href="/contact" className="text-xs font-semibold text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
                <Input id="password" type="password" required placeholder="••••••••" className="pl-10" />
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Log in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-soft">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-primary hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </FadeIn>
    </div>
  );
}
