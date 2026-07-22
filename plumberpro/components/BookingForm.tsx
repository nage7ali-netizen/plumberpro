"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import type { Plumber } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function BookingForm({ plumber }: { plumber: Plumber }) {
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(plumber.services[0] ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-card border border-line bg-white p-8 text-center shadow-soft">
        <CheckCircle2 className="size-12 text-success" />
        <h3 className="mt-4 text-lg font-bold text-ink">Request sent</h3>
        <p className="mt-2 text-sm text-ink-soft">
          {plumber.name.split(" ")[0]} typically responds in {plumber.responseTime.toLowerCase()}.
          We&apos;ll notify you by email as soon as they confirm.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-card border border-line bg-white p-6 shadow-soft"
      aria-label={`Request a booking with ${plumber.name}`}
    >
      <div className="flex items-center gap-2">
        <CalendarCheck className="size-5 text-primary" />
        <h3 className="text-lg font-bold text-ink">Request this pro</h3>
      </div>
      <p className="mt-1 text-sm text-ink-soft">Get a response in {plumber.responseTime.toLowerCase()}.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Service needed
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {plumber.services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </div>

        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Your name
          </label>
          <Input id="name" required placeholder="Jane Doe" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-ink-soft">
              Phone
            </label>
            <Input id="phone" type="tel" required placeholder="(555) 555-1234" />
          </div>
          <div>
            <label htmlFor="zip" className="mb-1.5 block text-xs font-semibold text-ink-soft">
              ZIP code
            </label>
            <Input id="zip" required placeholder={plumber.zip} maxLength={5} />
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Describe the issue
          </label>
          <textarea
            id="notes"
            rows={3}
            placeholder="e.g. Kitchen faucet has been dripping for two days"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>

        <Button type="submit" className="w-full" size="lg">
          Request booking
        </Button>
        <p className="text-center text-xs text-ink-soft">
          Free to request. You&apos;ll only pay {plumber.name.split(" ")[0]} directly for completed work.
        </p>
      </div>
    </form>
  );
}
