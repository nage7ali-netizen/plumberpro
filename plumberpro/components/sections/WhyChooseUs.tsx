import { ShieldCheck, Clock3, Tag, Headset } from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/FadeIn";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Every pro is vetted",
    description: "License, insurance, and background checks are verified before any plumber joins PlumberPro.",
  },
  {
    icon: Tag,
    title: "Upfront, transparent pricing",
    description: "See hourly rates and starting prices before you book — no surprise fees after the job is done.",
  },
  {
    icon: Clock3,
    title: "Fast response times",
    description: "Most plumbers on PlumberPro respond within an hour, with same-day emergency availability.",
  },
  {
    icon: Headset,
    title: "Backed by real support",
    description: "Our team helps resolve any dispute or issue, with a satisfaction guarantee on every booking.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-ink py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-light">Why PlumberPro</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            The safer way to hire a plumber
          </h2>
        </FadeIn>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="glass-dark h-full rounded-card p-6">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-primary-light">
                  <reason.icon className="size-6" strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{reason.title}</h3>
                <p className="mt-2 text-sm text-white/60">{reason.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
