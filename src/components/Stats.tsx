"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const scope = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const nums = gsap.utils.toArray<HTMLElement>(".stat-num");
      nums.forEach((el) => {
        const target = Number(el.dataset.value ?? 0);
        if (prefersReduced) {
          el.textContent = String(target);
          return;
        }
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={scope} className="bg-ink py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
            Numbers that keep us honest
          </h2>
          <p className="max-w-md text-sm text-white/60">
            Every figure below is a closed deal, a verified listing, or a family
            that got their keys on time.
          </p>
        </div>

        <div className="grid grid-cols-2 divide-line/10 border border-white/10 md:grid-cols-4 md:divide-x">
          {STATS.map((s) => (
            <div key={s.label} className="border-b border-white/10 p-6 md:border-b-0 lg:p-10">
              <p className="font-[family-name:var(--font-display)] text-4xl font-semibold text-gold lg:text-6xl">
                <span className="stat-num" data-value={s.value}>
                  0
                </span>
                {s.suffix}
              </p>
              <p className="mt-2 text-xs font-bold tracking-[0.18em] text-white/60 uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
