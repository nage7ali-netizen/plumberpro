import { Search, Calendar, Wrench } from "lucide-react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/FadeIn";

const steps = [
  {
    icon: Search,
    title: "Search your ZIP code",
    description: "Tell us what plumbing issue you have and where you're located. We match you with available pros nearby.",
  },
  {
    icon: Calendar,
    title: "Compare and book",
    description: "Review verified ratings, upfront pricing, and response times, then book the plumber that fits your job.",
  },
  {
    icon: Wrench,
    title: "Get it fixed",
    description: "Your plumber arrives, does the work, and you pay through PlumberPro — backed by our satisfaction guarantee.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">How it works</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Booked in three steps, not three phone calls
        </h2>
      </FadeIn>

      <StaggerGroup className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-line sm:block" aria-hidden="true" />
        {steps.map((step, i) => (
          <StaggerItem key={step.title} className="relative flex flex-col items-center text-center">
            <div className="relative z-10 flex size-16 items-center justify-center rounded-2xl bg-white shadow-lift ring-1 ring-line">
              <step.icon className="size-7 text-primary" strokeWidth={2} />
              <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-bold text-ink">{step.title}</h3>
            <p className="mt-2 max-w-xs text-sm text-ink-soft">{step.description}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
