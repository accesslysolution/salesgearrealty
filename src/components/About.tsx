"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Handshake, Building2, UserCheck } from "lucide-react";
import Reveal from "./Reveal";

// ── 100% Symmetrical Content for Builders vs. Home Buyers ──
const CONTENT = {
  builders: {
    badgeSubtitle: "Years of quiet, careful work in Pune real estate",
    headline: "The work speaks. We just show it.",
    p1: "Every mandate at Salesgear starts the same way — with study, not spend. Before a single ad goes live, we map the project's micro-market: who buys in this corridor, at what budget, for what reason, and what makes them hesitate. That research shapes everything that follows — the positioning, the creatives, the offer, and the exact audience we put it in front of. Only when the homework is done do the campaigns begin.",
    p2: "We run Meta and Google Ads with one obsession: intent. Layered targeting narrows the audience to genuine home seekers, qualifying questions on every form filter the casual from the serious, and AI-driven screening reads every response before it ever reaches a call list. Then comes the step most firms skip — every lead is personally called and verified by our team. The ones that don't hold up never reach you. The ones that do are worth the drive.",
    p3: "From that point on, nothing happens behind a curtain. Every campaign, every source, every follow-up, and every outcome is documented and shared with the builder it belongs to — through the site visit, the negotiation, and the closing. You never have to ask what we did with your project. You already know. That's been our way of working on every mandate, without exception — not the loudest way of doing business, just the one that keeps builders coming back.",
    card1Title: "Quality over quantity, always",
    card1Desc: "AI-assisted screening, qualifying filters, and personal verification calls on every campaign — fewer leads on paper, more genuine buyers at your site.",
    card2Title: "Nothing happens behind the curtain",
    card2Desc: "From ad spend to final booking, every step is documented and shared. You never have to ask what we did — you already know.",
    cta: "START A CONVERSATION",
    href: "#contact",
  },
  buyers: {
    badgeSubtitle: "Years guiding Pune buyers to secure, verified home ownership",
    headline: "Real estate advisory, without the broker noise.",
    p1: "Every home search at Salesgear starts with listening, not pitching. Before we recommend a single property, we sit down with your exact requirements — budget, commute, lifestyle, and non-negotiables. We don't push whatever inventory an agency is trying to clear; we map Pune's prime residential corridors to find the specific micro-markets and developments that actually fit your future.",
    p2: "We operate exclusively on direct builder mandates. That means zero broker markup, transparent launch pricing, and direct access to official developer rate cards. But before you ever step foot on a project site, our legal desk checks the RERA registration, sanctioned building plans, and title history. If a property has red flags or compromised titles, we tell you to walk away — even if it costs us the sale.",
    p3: "From your first site visit to the day you receive your keys, you work with a single dedicated advisor. We handle the price negotiations directly with the developer, assist with fast-tracked home loan sanctions across top banking partners, and manage the registration paperwork. You won't remember our marketing; you'll just remember that your purchase was calm, clear, and completely transparent.",
    card1Title: "Vetted before you visit",
    card1Desc: "RERA compliance, legal titles, and sanctioned building plans are rigorously checked by our legal desk before we recommend any property.",
    card2Title: "Zero broker markup",
    card2Desc: "Direct builder mandates mean you get transparent, developer-direct pricing and exclusive launch offers with zero hidden agency fees.",
    cta: "EXPLORE RESIDENCES",
    href: "#projects",
  },
};

export default function About() {
  const [activeTab, setActiveTab] = useState<"builders" | "buyers">("builders");
  const d = CONTENT[activeTab];

  return (
    <section id="about" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        
        {/* Left Column: Image collage + Dynamic Statistics Badge */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] max-w-md overflow-hidden bg-ink-2 shadow-2xl">
            <Image
              src="/images/hero1.avif"
              alt="Salesgear real estate advisory and mandate execution in Pune"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          
          <div className="absolute -right-2 -bottom-6 hidden max-w-xs border-t-4 border-red bg-ink p-6 shadow-card-lg sm:block lg:-right-8 transition-all duration-300">
            <p className="font-[family-name:var(--font-display)] text-4xl font-semibold text-gold">
              6+
            </p>
            <p className="mt-1 text-sm font-semibold text-white/80 leading-snug">
              {d.badgeSubtitle}
            </p>
          </div>
        </Reveal>

        {/* Right Column: Toggle + Dynamic Content */}
        <div>
          <Reveal>
            <span className="eyebrow">About Salesgear</span>
            
            {/* ── Interactive Question Toggle ── */}
            <div className="mt-4 mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate mb-2.5">
                What brings you to Salesgear today?
              </p>
              <div className="inline-flex rounded-xl bg-ink/5 p-1 border border-ink/10">
                <button
                  onClick={() => setActiveTab("builders")}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all duration-300 sm:text-sm sm:px-5 sm:py-2.5 ${
                    activeTab === "builders"
                      ? "bg-ink text-gold shadow-md"
                      : "text-ink/70 hover:text-ink"
                  }`}
                >
                  <Building2 size={15} />
                  For Builders
                </button>
                <button
                  onClick={() => setActiveTab("buyers")}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all duration-300 sm:text-sm sm:px-5 sm:py-2.5 ${
                    activeTab === "buyers"
                      ? "bg-ink text-gold shadow-md"
                      : "text-ink/70 hover:text-ink"
                  }`}
                >
                  <UserCheck size={15} />
                  For Home Buyers
                </button>
              </div>
            </div>
          </Reveal>

          {/* ── Smooth Animated Content Area ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-ink md:text-5xl">
                {d.headline}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate md:text-lg">
                <p>{d.p1}</p>
                <p>{d.p2}</p>
                <p>{d.p3}</p>
              </div>

              {/* Dynamic Feature Cards */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="flex gap-4 border border-ink/5 bg-white/50 p-4 rounded-xl backdrop-blur-sm shadow-sm sm:p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-gold-soft text-gold-deep rounded-lg">
                    <ShieldCheck size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-ink text-sm sm:text-base">{d.card1Title}</h3>
                    <p className="mt-1 text-xs text-slate sm:text-sm leading-relaxed">
                      {d.card1Desc}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 border border-ink/5 bg-white/50 p-4 rounded-xl backdrop-blur-sm shadow-sm sm:p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-gold-soft text-gold-deep rounded-lg">
                    <Handshake size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-ink text-sm sm:text-base">{d.card2Title}</h3>
                    <p className="mt-1 text-xs text-slate sm:text-sm leading-relaxed">
                      {d.card2Desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dynamic CTA */}
              <div className="mt-10">
                <a
                  href={d.href}
                  className="inline-block bg-ink px-8 py-4 text-xs font-bold tracking-widest text-white uppercase transition-colors hover:bg-gold hover:text-ink shadow-lg sm:text-sm"
                >
                  {d.cta}
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}