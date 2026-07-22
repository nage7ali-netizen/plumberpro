"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
  variant?: "hero" | "compact";
}

export function SearchBar({ className, variant = "hero" }: SearchBarProps) {
  const router = useRouter();
  const [service, setService] = useState("");
  const [zip, setZip] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (service) params.set("service", service);
    if (zip) params.set("zip", zip);
    router.push(`/search?${params.toString()}`);
  }

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "glass flex w-full flex-col gap-2 rounded-2xl p-2 shadow-lift sm:flex-row sm:items-center",
        isHero ? "max-w-2xl" : "max-w-xl",
        className
      )}
      role="search"
      aria-label="Search for a plumber"
    >
      <label className="flex flex-1 items-center gap-3 rounded-xl bg-white px-4 py-3 neu">
        <Search className="size-5 shrink-0 text-ink-soft" aria-hidden="true" />
        <span className="sr-only">Service needed</span>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-ink outline-none"
        >
          <option value="">What do you need done?</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 neu sm:w-40">
        <MapPin className="size-5 shrink-0 text-ink-soft" aria-hidden="true" />
        <span className="sr-only">ZIP code</span>
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          placeholder="ZIP code"
          value={zip}
          onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
          className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink-soft/60"
        />
      </label>

      <Button type="submit" size="lg" className="shrink-0">
        <Search className="size-4" />
        Find a plumber
      </Button>
    </form>
  );
}
