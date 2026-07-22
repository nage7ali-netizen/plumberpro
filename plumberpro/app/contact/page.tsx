import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the PlumberPro team for support, partnership questions, or help finding a licensed plumber near you.",
  alternates: { canonical: "/contact" },
};

const infoCards = [
  {
    icon: Phone,
    title: "Call us",
    detail: "1-800-555-0199",
    sub: "Mon–Fri, 8am–7pm ET",
  },
  {
    icon: Mail,
    title: "Email us",
    detail: "support@plumberpro.com",
    sub: "We reply within one business day",
  },
  {
    icon: MapPin,
    title: "Headquarters",
    detail: "Austin, Texas",
    sub: "Serving all 50 states",
  },
  {
    icon: Clock,
    title: "Support hours",
    detail: "24/7 for emergencies",
    sub: "Standard support 8am–7pm ET",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">Contact</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          We&apos;re here to help
        </h1>
        <p className="mt-4 text-ink-soft">
          Questions about booking a plumber, listing your business, or
          anything else? Send us a message and our team will follow up.
        </p>
      </FadeIn>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
        <FadeIn className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {infoCards.map((card) => (
            <div key={card.title} className="rounded-card border border-line bg-white p-6 shadow-soft">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <card.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-ink">{card.title}</h3>
              <p className="mt-1 text-sm font-semibold text-ink">{card.detail}</p>
              <p className="mt-1 text-xs text-ink-soft">{card.sub}</p>
            </div>
          ))}
        </FadeIn>

        <FadeIn delay={0.1}>
          <form className="rounded-card border border-line bg-white p-7 shadow-soft" aria-label="Contact form">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                  First name
                </label>
                <Input id="firstName" required placeholder="Jane" />
              </div>
              <div>
                <label htmlFor="lastName" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                  Last name
                </label>
                <Input id="lastName" required placeholder="Doe" />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                Email address
              </label>
              <Input id="email" type="email" required placeholder="jane@example.com" />
            </div>

            <div className="mt-4">
              <label htmlFor="topic" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                What&apos;s this about?
              </label>
              <select
                id="topic"
                className="h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option>Finding a plumber</option>
                <option>Listing my plumbing business</option>
                <option>Billing question</option>
                <option>Something else</option>
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                required
                placeholder="How can we help?"
                className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
              Send message
            </Button>
          </form>
        </FadeIn>
      </div>
    </div>
  );
}
