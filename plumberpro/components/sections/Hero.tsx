"use client";

import { motion } from "framer-motion";
import { Droplets, ShieldCheck, Wrench, Star } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { StatCounter } from "@/components/StatCounter";
import { Badge } from "@/components/ui/badge";

const floatIcons = [
  { Icon: Droplets, className: "left-[6%] top-[18%] size-8 text-primary/30", delay: 0 },
  { Icon: Wrench, className: "right-[10%] top-[12%] size-9 text-accent/30", delay: 1.1 },
  { Icon: ShieldCheck, className: "left-[14%] bottom-[16%] size-7 text-success/30", delay: 2 },
  { Icon: Star, className: "right-[16%] bottom-[22%] size-6 text-accent/40", delay: 0.6 },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-bg">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      {floatIcons.map(({ Icon, className, delay }, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute hidden sm:block ${className}`}
          animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
          aria-hidden="true"
        >
          <Icon className="size-full" strokeWidth={1.5} />
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <Badge variant="verified" label="Licensed & insured pros only" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-balance text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          Find a plumber you can{" "}
          <span className="bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            actually trust
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-balance text-lg text-ink-soft"
        >
          Compare verified, background-checked plumbers near you, see upfront
          pricing, and book a repair in minutes — no cold calling required.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex justify-center"
        >
          <SearchBar />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-10"
        >
          <StatCounter value={12400} suffix="+" label="Licensed plumbers" />
          <StatCounter value={286000} suffix="+" label="Jobs completed" />
          <StatCounter value={98} suffix="%" label="Customer satisfaction" />
        </motion.div>
      </div>
    </section>
  );
}
