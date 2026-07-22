import type { Metadata } from "next";
import { ShieldCheck, Users, MapPinned, HeartHandshake } from "lucide-react";
import { StatCounter } from "@/components/StatCounter";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "PlumberPro connects homeowners with licensed, verified plumbers across the United States. Learn about our mission, our vetting process, and our team.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Trust first",
    description: "Every plumber is license-verified and background-checked before they can join.",
  },
  {
    icon: Users,
    title: "Built for homeowners",
    description: "No cold calling, no hidden fees — just clear comparisons and upfront pricing.",
  },
  {
    icon: MapPinned,
    title: "Nationwide coverage",
    description: "Thousands of local plumbers across all 50 states, from small towns to major metros.",
  },
  {
    icon: HeartHandshake,
    title: "Fair for pros too",
    description: "Simple pricing and real leads, so plumbers can spend less on marketing and more on the job.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-white to-bg px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-primary">About PlumberPro</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Hiring a plumber shouldn&apos;t feel like a gamble
          </h1>
          <p className="mt-5 text-lg text-ink-soft">
            PlumberPro started with a simple frustration: it was nearly
            impossible to know if the plumber on the other end of the phone
            was licensed, fairly priced, or even available. We built a
            platform where every professional is verified up front, pricing
            is visible before you book, and reviews come from real completed
            jobs.
          </p>
        </FadeIn>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
          <StatCounter value={12400} suffix="+" label="Licensed plumbers" />
          <StatCounter value={286000} suffix="+" label="Jobs completed" />
          <StatCounter value={50} label="States covered" />
          <StatCounter value={98} suffix="%" label="Satisfaction rate" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink">What we stand for</h2>
        </FadeIn>
        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <div className="h-full rounded-card border border-line bg-white p-6 shadow-soft">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <value.icon className="size-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{value.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}
