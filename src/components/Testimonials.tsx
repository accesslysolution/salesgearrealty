"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { FaQuoteLeft } from "react-icons/fa6";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const t = TESTIMONIALS[index];

  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Client reviews"
          title="What buyers say about us"
        />

        <div className="relative border border-line bg-white p-8 shadow-card md:p-12">
          <FaQuoteLeft className="absolute -top-5 left-8 h-10 w-10 bg-white p-1 text-gold" />

          <div className="min-h-[190px] md:min-h-[160px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: 40 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 * dir }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <div className="mb-4 flex gap-1 text-gold" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} size={16} />
                  ))}
                </div>
                <p className="text-lg leading-relaxed text-ink md:text-xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center bg-ink font-[family-name:var(--font-display)] text-lg font-semibold text-gold">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{t.name}</p>
                    <p className="text-sm text-slate">{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDir(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-1.5 transition-all duration-300 ${
                    i === index ? "w-8 bg-gold" : "w-3 bg-line hover:bg-gold/50"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="grid h-11 w-11 place-items-center border border-line text-ink transition-colors hover:border-gold hover:bg-gold"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next review"
                className="grid h-11 w-11 place-items-center border border-line text-ink transition-colors hover:border-gold hover:bg-gold"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
