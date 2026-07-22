import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/FadeIn";

export function CtaPlumbers() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-primary to-primary-dark px-6 py-14 text-center shadow-lift sm:px-16">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
          <div className="relative mx-auto flex max-w-xl flex-col items-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <TrendingUp className="size-7" />
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Are you a plumber? Grow your business with PlumberPro
            </h2>
            <p className="mt-4 text-balance text-white/80">
              Join thousands of licensed plumbers getting matched with
              homeowners in their area. List your business free, no long-term
              contracts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg">
                <Link href="/register?type=plumber">
                  List your business free
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                <Link href="/pricing">See pricing plans</Link>
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
