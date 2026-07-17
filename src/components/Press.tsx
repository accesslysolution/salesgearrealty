"use client";

import { PRESS } from "@/lib/data";
import Reveal from "./Reveal";

export default function Press() {
  return (
    <section className="border-y border-line bg-mist py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <span className="eyebrow">In the news</span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-ink md:text-3xl">
            What the media says about us
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {PRESS.map((name) => (
            <span
              key={name}
              className="font-[family-name:var(--font-display)] text-lg font-semibold text-slate/60 transition-colors hover:text-ink md:text-xl"
            >
              {name}
            </span>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-slate/60">
          Placeholder publication names — swap in your real press logos and links.
        </p>
      </div>
    </section>
  );
}
