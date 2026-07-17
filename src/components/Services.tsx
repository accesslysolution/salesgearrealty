"use client";

import { motion } from "framer-motion";
import { Home, ClipboardCheck, Network, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const ICONS = [Home, ClipboardCheck, Network];

export default function Services() {
  return (
    <section id="services" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our services"
          title="Three ways we can help"
          subtitle="Whether you're buying, protecting an asset, or closing deals for clients — there's a desk for you."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="group flex flex-col border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-card-lg"
              >
                <span className="mb-6 grid h-14 w-14 place-items-center bg-gold-soft text-gold-deep transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                  <Icon size={26} />
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink md:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate md:text-base">
                  {s.body}
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-red transition-colors group-hover:text-gold-deep"
                >
                  {s.cta}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
