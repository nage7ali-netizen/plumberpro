"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Mail, Lock, User, Wrench, Home } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeIn } from "@/components/FadeIn";
import { cn } from "@/lib/utils";

function RegisterFormInner() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") === "plumber" ? "plumber" : "homeowner";
  const [accountType, setAccountType] = useState<"homeowner" | "plumber">(initialType);

  return (
    <FadeIn className="w-full max-w-md">
      <div className="flex justify-center">
        <Link href="/">
          <Logo />
        </Link>
      </div>

      <div className="mt-8 rounded-card border border-line bg-white p-8 shadow-lift">
        <h1 className="text-xl font-extrabold tracking-tight text-ink">Create your account</h1>
        <p className="mt-1 text-sm text-ink-soft">Get started with PlumberPro in under a minute.</p>

        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-bg p-1">
          <button
            type="button"
            onClick={() => setAccountType("homeowner")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition-all",
              accountType === "homeowner" ? "bg-white text-primary shadow-soft" : "text-ink-soft"
            )}
          >
            <Home className="size-4" /> Homeowner
          </button>
          <button
            type="button"
            onClick={() => setAccountType("plumber")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition-all",
              accountType === "plumber" ? "bg-white text-primary shadow-soft" : "text-ink-soft"
            )}
          >
            <Wrench className="size-4" /> Plumber
          </button>
        </div>

        <form className="mt-6 space-y-4" aria-label="Registration form">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-ink-soft">
              {accountType === "plumber" ? "Business name" : "Full name"}
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
              <Input
                id="name"
                required
                placeholder={accountType === "plumber" ? "Reilly Plumbing Co." : "Jane Doe"}
                className="pl-10"
              />
            </div>
          </div>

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
            <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-ink-soft">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
              <Input id="password" type="password" required placeholder="At least 8 characters" className="pl-10" />
            </div>
          </div>

          {accountType === "plumber" && (
            <div>
              <label htmlFor="license" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                License number
              </label>
              <Input id="license" required placeholder="e.g. PL-TX-10234" />
            </div>
          )}

          <Button type="submit" className="w-full" size="lg">
            {accountType === "plumber" ? "Create business account" : "Create account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-soft">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </FadeIn>
  );
}

export function RegisterForm() {
  return (
    <Suspense fallback={null}>
      <RegisterFormInner />
    </Suspense>
  );
}
