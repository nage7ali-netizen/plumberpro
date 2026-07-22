import Link from "next/link";
import { Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Wrench className="size-8" />
      </div>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-ink">Page not found</h1>
      <p className="mt-2 max-w-sm text-ink-soft">
        The page you&apos;re looking for might have moved or no longer exists.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Back to homepage</Link>
      </Button>
    </div>
  );
}
