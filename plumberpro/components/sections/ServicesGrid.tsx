import * as Icons from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/FadeIn";

export function ServicesGrid() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">Services</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Whatever the job, there&apos;s a pro for it
        </h2>
        <p className="mt-4 text-ink-soft">
          From a five-minute faucet fix to a full repipe, browse plumbers by
          the exact service you need.
        </p>
      </FadeIn>

      <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Wrench;
          return (
            <StaggerItem key={service.id}>
              <Link
                href={`/search?service=${service.id}`}
                className="group flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="size-6" strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{service.name}</h3>
                <p className="mt-1.5 flex-1 text-sm text-ink-soft">{service.description}</p>
                <p className="mt-4 text-sm font-semibold text-primary">
                  From {formatPrice(service.startingPrice)}
                </p>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
