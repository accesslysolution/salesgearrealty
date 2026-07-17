"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, BedDouble, Bath, Ruler } from "lucide-react";
import { PROPERTIES } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function FeaturedProperties() {
  return (
    <section id="projects" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Featured projects"
          title="Handpicked homes on the market now"
          subtitle="Direct builder mandates in Pune's fastest-growing corridors — pre-negotiated pricing, legal titles verified."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="group flex flex-col overflow-hidden bg-white shadow-card transition-shadow duration-300 hover:shadow-card-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold tracking-wider text-white uppercase ${
                    p.tag === "New Launch" ? "bg-gold-deep" : "bg-red"
                  }`}
                >
                  {p.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate uppercase">
                  <MapPin size={13} className="text-gold-deep" />
                  {p.location}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-slate">{p.config}</p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs font-semibold text-slate">
                  {p.beds > 0 && (
                    <span className="flex items-center gap-1.5">
                      <BedDouble size={15} className="text-gold-deep" /> {p.beds} Beds
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Bath size={15} className="text-gold-deep" /> {p.baths} Baths
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Ruler size={15} className="text-gold-deep" /> {p.area}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <p className="text-lg font-extrabold text-ink">{p.price}</p>
                  <a
                    href="#contact"
                    className="border border-ink px-4 py-2 text-xs font-bold tracking-wide text-ink transition-colors hover:bg-gold hover:border-gold"
                  >
                    KNOW DETAILS
                  </a>
                </div>
              </div>
            </motion.article>
          ))}

          {/* View-all tile */}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="group grid min-h-[280px] place-items-center border-2 border-dashed border-gold-deep/40 bg-gold-soft transition-colors hover:bg-gold"
          >
            <span className="text-center">
              <span className="font-[family-name:var(--font-display)] block text-2xl font-semibold text-ink">
                View all properties
              </span>
              <span className="mt-1 block text-sm font-semibold text-slate group-hover:text-ink">
                90+ verified listings →
              </span>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
