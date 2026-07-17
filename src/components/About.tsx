"use client";

import Image from "next/image";
import { ShieldCheck, Handshake } from "lucide-react";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Image collage */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] max-w-md overflow-hidden bg-ink-2">
            <Image
              src="/images/hero1.avif"
              alt="Salesgear consultant handing over keys to a new homeowner"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-2 -bottom-6 hidden max-w-xs border-t-4 border-red bg-ink p-6 shadow-card-lg sm:block lg:-right-8">
            <p className="font-[family-name:var(--font-display)] text-4xl font-semibold text-gold">
              6+
            </p>
            <p className="mt-1 text-sm font-semibold text-white/80">
              Years matching Pune buyers with the right properties
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow">About Salesgear</span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-ink md:text-5xl">
              A technology bridge between builders, buyers, and partners
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-slate md:text-lg">
              Salesgear started with a simple frustration: buying property in Pune
              meant juggling brokers, unverified listings, and paperwork nobody
              explained. We built an agency that fixes all three — direct builder
              mandates, a legal desk that screens every title, and one point of
              contact from first visit to registration.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate md:text-lg">
              Today we serve home buyers, NRI investors, and a growing channel
              partner network across the city&apos;s fastest-appreciating corridors.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-gold-soft text-gold-deep">
                <ShieldCheck size={22} />
              </span>
              <div>
                <h3 className="font-bold text-ink">Verified inventory</h3>
                <p className="mt-1 text-sm text-slate">
                  RERA registration and clear titles checked before listing.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-gold-soft text-gold-deep">
                <Handshake size={22} />
              </span>
              <div>
                <h3 className="font-bold text-ink">Zero-pressure advice</h3>
                <p className="mt-1 text-sm text-slate">
                  We tell you which projects to skip, not just which to buy.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href="#contact"
              className="mt-10 inline-block bg-ink px-8 py-4 text-sm font-bold tracking-wide text-white transition-colors hover:bg-gold hover:text-ink"
            >
              CONTACT US NOW
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}