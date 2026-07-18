"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import SectionHeading from "./SectionHeading";

// Local AVIF images to replace external URLs
const LOCAL_IMAGES = [
  "/images/hero1.avif",
  "/images/hero2.avif",
  "/images/hero3.avif",
  "/images/hero4.avif",
];

export default function Categories() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="" /* Passes empty string to satisfy TypeScript without rendering text */
          title="What are you looking for?"
          subtitle="Six ways to start your search — every category screened by our legal desk before it reaches you."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {CATEGORIES.map((c, i) => {
            // Cycle through the 4 local images based on the item index
            const imageSrc = LOCAL_IMAGES[i % LOCAL_IMAGES.length];
            
            // Overrides the title of the first category to include 1, 2, and 3 BHKs
            const displayTitle = i === 0 ? "1, 2 & 3 BHK Apartments" : c.title;

            return (
              <motion.a
                key={c.title}
                href="#projects"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative aspect-[4/3] overflow-hidden bg-mist"
              >
                <Image
                  src={imageSrc}
                  alt={displayTitle}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-5">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white md:text-xl">
                      {displayTitle}
                    </h3>
                    <p className="text-xs font-semibold text-gold md:text-sm">{c.count}</p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-gold text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}