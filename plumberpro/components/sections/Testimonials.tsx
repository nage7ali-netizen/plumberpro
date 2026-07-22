"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { RatingStars } from "@/components/RatingStars";
import { FadeIn } from "@/components/FadeIn";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [paused, next]);

  const current = testimonials[index];

  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">Testimonials</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Homeowners trust PlumberPro
        </h2>
      </FadeIn>

      <div
        className="relative mt-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="glass relative overflow-hidden rounded-card px-6 py-10 shadow-lift sm:px-16 sm:py-14">
          <Quote className="absolute left-6 top-6 size-10 text-primary/10 sm:left-10 sm:top-10" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-center"
            >
              <RatingStars rating={current.rating} className="justify-center" />
              <p className="mx-auto mt-5 max-w-2xl text-balance text-lg font-medium text-ink sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <div className="relative size-11 overflow-hidden rounded-full">
                  <Image src={current.avatarUrl} alt={current.name} fill sizes="44px" className="object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-ink">{current.name}</p>
                  <p className="text-xs text-ink-soft">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-primary" : "w-2 bg-line"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            aria-label="Next testimonial"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
