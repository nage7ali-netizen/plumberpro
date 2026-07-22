import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredPlumbers } from "@/lib/data";
import { PlumberCard } from "@/components/PlumberCard";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";

export function FeaturedPlumbers() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-accent">Featured</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Top-rated plumbers this month
            </h2>
          </div>
          <Button asChild variant="secondary">
            <Link href="/search">
              View all plumbers
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </FadeIn>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPlumbers.map((plumber, i) => (
            <StaggerItem key={plumber.id}>
              <PlumberCard plumber={plumber} priority={i < 2} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
