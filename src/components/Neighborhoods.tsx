"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { NEIGHBORHOODS } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Neighborhoods() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Localities we cover"
          title="Find the neighborhood for you"
          subtitle="Each corridor has its own price curve, rental yield, and lifestyle. We know them street by street."
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {NEIGHBORHOODS.map((n, i) => (
            <motion.a
              key={n.name}
              href="#projects"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
              className={`group relative overflow-hidden ${
                i === 0 || i === 5 ? "lg:row-span-2 aspect-[4/5]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={n.image}
                alt={n.name}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white md:text-2xl">
                  {n.name}
                </h3>
                <p className="mt-0.5 inline-block bg-gold px-2 py-0.5 text-xs font-bold text-ink">
                  {n.count}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
