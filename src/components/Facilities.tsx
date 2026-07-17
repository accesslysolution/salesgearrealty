"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Eye,
  Scale,
  BadgePercent,
  Timer,
  Landmark,
} from "lucide-react";
import { FACILITIES } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const ICONS = [TrendingUp, Eye, Scale, BadgePercent, Timer, Landmark];

export default function Facilities() {
  return (
    <section className="bg-ink py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Salesgear add-ons"
          title="Everything after the handshake"
          subtitle="Buying is step one. These are the services that keep working for you afterwards."
        />

        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group bg-ink p-8 transition-colors duration-300 hover:bg-ink-2"
              >
                <span className="mb-5 inline-grid h-12 w-12 place-items-center border border-gold/40 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                  <Icon size={22} />
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white md:text-xl">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
