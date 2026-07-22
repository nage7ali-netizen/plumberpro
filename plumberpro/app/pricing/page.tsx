import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/FadeIn";
import { cn, formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing for Plumbers",
  description:
    "Simple, transparent pricing plans for licensed plumbers to list their business, get leads, and grow with PlumberPro. Plans from Free to Premium.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">Pricing for plumbers</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Plans that grow with your business
        </h1>
        <p className="mt-4 text-ink-soft">
          Start free, upgrade when you&apos;re ready for more leads. Cancel or
          change plans anytime — no long-term contracts.
        </p>
      </FadeIn>

      <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pricingPlans.map((plan) => (
          <StaggerItem key={plan.id}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-card border p-7 transition-all duration-300 hover:-translate-y-1",
                plan.highlighted
                  ? "border-primary bg-white shadow-glow ring-2 ring-primary"
                  : "border-line bg-white shadow-soft hover:shadow-lift"
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-pill bg-primary px-3 py-1 text-xs font-bold text-white">
                  Most popular
                </span>
              )}
              <h2 className="text-lg font-bold text-ink">{plan.name}</h2>
              <p className="mt-1 text-sm text-ink-soft">{plan.description}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-ink">{formatPrice(plan.price)}</span>
                <span className="text-sm text-ink-soft">/{plan.billingPeriod}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className="mt-7 w-full"
                variant={plan.highlighted ? "primary" : "secondary"}
              >
                <Link href="/register?type=plumber">{plan.cta}</Link>
              </Button>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <FadeIn className="mx-auto mt-20 max-w-3xl rounded-card border border-line bg-white p-8 text-center shadow-soft">
        <h2 className="text-xl font-bold text-ink">Not sure which plan fits?</h2>
        <p className="mt-2 text-ink-soft">
          Most solo plumbers start on Starter and move to Pro once bookings
          pick up. Multi-crew shops typically choose Premium for top
          placement and team profiles.
        </p>
        <Button asChild variant="secondary" className="mt-5">
          <Link href="/contact">Talk to our team</Link>
        </Button>
      </FadeIn>
    </div>
  );
}
