"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ShieldCheck, Handshake, Brain, ArrowRight, ArrowLeft, Building2, TrendingUp } from "lucide-react";

// ── 3 Atmospheric Slides (Quiet, dusk-toned, expensive silence) ──
const SLIDES = [
  {
    lines: [
      "The best site visits",
      "end with a quiet drive home.",
      "Nothing left to figure out.",
    ],
    highlight: 1, // Highlight "end with a quiet drive home."
    subtitle:
      "Long before you arrive, we've done the walking — through the papers, the pricing, the promises. So when you stand in that doorway, the only voice in your head is yours.",
    image: "/images/hero5.avif",
    cta: "EXPLORE RESIDENCES",
    href: "#projects",
    icons: [
      { icon: ShieldCheck, text: "Vetted Titles", desc: "Every property screened by our legal desk before a single visit." },
      { icon: Building2, text: "Direct Builder Rates", desc: "Zero broker markup, with transparent launch pricing passed straight to you." },
      { icon: Brain, text: "Data-Driven Matching", desc: "Pairing your exact lifestyle needs to Pune's prime micro-markets." },
    ],
  },
  {
    lines: [
      "Some firms build",
      "this year's numbers.",
      "We're building the next twenty.",
    ],
    highlight: 2, // Highlight "We're building the next twenty."
    subtitle:
      "The builders we work with don't talk about us much. Their next project does. That's the only kind of noise we've ever wanted to make.",
    image: "/images/hero2.avif",
    cta: "MANDATE PARTNERSHIPS",
    href: "#partner",
    icons: [
      { icon: TrendingUp, text: "Quiet Velocity", desc: "High-converting sales mandates executed without brand dilution." },
      { icon: Brain, text: "Precision Targeting", desc: "AI-qualified buyer pipelines delivered with consistent weekly reporting." },
      { icon: Handshake, text: "On-Ground Authority", desc: "Trained closing teams stationed permanently at your project site." },
    ],
  },
  {
    lines: [
      "Some partners you manage.",
      "Some you monitor.",
      "And some, you simply forget to worry about.",
    ],
    highlight: 2, // Highlight "And some, you simply forget to worry about."
    subtitle:
      "Ten years from now, you won't remember what we said here. You'll remember that everything simply happened the way it was supposed to. That's the part we're building for.",
    image: "/images/hero3.avif",
    cta: "SPEAK WITH AN ADVISOR",
    href: "#contact",
    icons: [
      { icon: ShieldCheck, text: "Absolute Screening", desc: "Sanctioned plans and RERA compliance verified as a strict prerequisite." },
      { icon: Handshake, text: "Seamless Handover", desc: "One dedicated advisor walking with you from first visit to registration." },
      { icon: Building2, text: "Enduring Value", desc: "Focusing exclusively on high-appreciation corridors in Wagholi and NIBM." },
    ],
  },
];

// ── Hero ─────────────────────────────────────────────────────
export default function Hero() {
  const scope = useRef<HTMLDivElement>(null);
  const animating = useRef(false);
  const [slide, setSlide] = useState(0);

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Entrance + per-slide animations (ONLY animates text & cards, leaving images locked at 100% full-screen)
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-line", { yPercent: 100 }, { yPercent: 0, duration: 0.6, stagger: 0.08 })
        .fromTo(".hero-sub", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, "-=0.35")
        .fromTo(".hero-cta", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, "-=0.3")
        .fromTo(".hero-feature-card", { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, "-=0.4");
    }, scope);
    return () => ctx.revert();
  }, [slide]);

  // One-time entrance for nav
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(".slide-nav", { y: 16, opacity: 0, duration: 0.5, delay: 0.3, ease: "power3.out" });
    }, scope);
    return () => ctx.revert();
  }, []);

  const goTo = useCallback((dir: 1 | -1) => {
    if (animating.current) return;
    const change = () => setSlide((s) => (s + dir + SLIDES.length) % SLIDES.length);

    if (reduced()) {
      change();
      return;
    }
    animating.current = true;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.in" },
        onComplete: () => {
          animating.current = false;
          change(); // state change triggers the "in" animation above
        },
      });
      tl.to(".hero-line", { yPercent: -100, duration: 0.3, stagger: 0.05 })
        .to([".hero-sub", ".hero-cta", ".hero-feature-card"], { opacity: 0, x: -10, duration: 0.25 }, "-=0.2");
    }, scope);
  }, []);

  const d = SLIDES[slide];

  return (
    /* ── STRICT 100vh HEIGHT: Increased top padding (pt-32 lg:pt-48 xl:pt-52) guarantees clearance from navbar ── */
    <section id="home" ref={scope} className="relative h-[100vh] min-h-[700px] w-full overflow-hidden bg-ink pt-32 pb-16 flex items-center lg:pt-48 lg:pb-24 xl:pt-52">
      
      {/* ── Background Image Layer (No zoom/scale transforms; pure full-screen cross-fade) ── */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden bg-ink pointer-events-none">
        {SLIDES.map((s, i) => (
          <div
            key={s.image}
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ease-in-out ${
              i === slide ? "z-10 opacity-75" : "z-0 opacity-0"
            }`}
          >
            <Image
              src={s.image}
              alt={`Salesgear atmospheric visual ${i + 1}`}
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover object-center w-full h-full"
            />
          </div>
        ))}

        {/* Readability Gradients (Dark left shadow, open right for photography) */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-ink/90 via-ink/60 to-transparent lg:from-ink/80 lg:via-ink/40" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-ink via-transparent to-ink/30" />
      </div>

      {/* Ambient gold glow (#C9A84C tones) */}
      <div className="absolute -top-32 -right-32 z-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl pointer-events-none" aria-hidden />

      {/* ── Content Grid (Added top margin mt-6 lg:mt-10 to safely push text below floating header) ── */}
      <div className="relative z-10 mx-auto grid max-w-7xl w-full items-center gap-8 px-4 mt-6 sm:mt-8 sm:px-6 lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-8 lg:mt-10 xl:mt-12">
        
        {/* Text column (Left side: heavy, quiet, atmospheric) */}
        <div className="max-w-2xl flex flex-col justify-center">
          
          {/* Refined editorial font scale: lg:text-5xl xl:text-6xl instead of 7xl */}
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
            {d.lines.map((line, i) => (
              <span key={`${slide}-${i}`} className="block overflow-hidden">
                <span className={`hero-line block ${i === d.highlight ? "text-gold" : ""}`}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-4 max-w-xl text-sm text-white/80 sm:mt-6 sm:text-base md:text-lg min-h-[40px] sm:min-h-[48px]">
            {d.subtitle}
          </p>

          <div className="mt-6 sm:mt-8">
            <a
              href={d.href}
              className="hero-cta inline-flex items-center gap-2 bg-red px-6 py-3.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#b52d22] sm:px-7 sm:py-4 sm:text-sm"
            >
              {d.cta}
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Slide nav */}
          <div className="slide-nav mt-6 flex items-center gap-3 sm:mt-10 sm:gap-4">
            <button
              onClick={() => goTo(-1)}
              aria-label="Previous slide"
              className="grid h-10 w-10 place-items-center border border-white/20 bg-ink/40 text-white/70 backdrop-blur-md transition-colors hover:border-gold hover:text-gold sm:h-11 sm:w-11"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => goTo(1)}
              aria-label="Next slide"
              className="grid h-10 w-10 place-items-center border border-white/20 bg-ink/40 text-white/70 backdrop-blur-md transition-colors hover:border-gold hover:text-gold sm:h-11 sm:w-11"
            >
              <ArrowRight size={16} />
            </button>
            <div className="ml-2 flex gap-2" aria-hidden>
              {SLIDES.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 transition-all duration-300 ${
                    i === slide ? "w-6 bg-gold sm:w-8" : "w-2.5 bg-white/20 sm:w-3"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Visual column (Right side: Obsidian glass cards with warm gold accents) ── */}
        <div className="mx-auto w-full max-w-md lg:mx-0 lg:w-[400px]">
          <div className="grid gap-2.5 sm:gap-3">
            {d.icons.map((item) => (
              <div
                key={item.text}
                className="hero-feature-card flex items-start gap-3.5 border border-gold/30 bg-ink/50 p-3.5 backdrop-blur-md shadow-xl transition-all hover:border-gold/60 hover:bg-ink/70 sm:gap-4 sm:p-5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center bg-white/5 text-gold border border-gold/20 sm:h-10 sm:w-10">
                  <item.icon size={18} className="sm:w-5 sm:h-5" />
                </span>
                <div>
                  <h3 className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm">
                    {item.text}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-white/75 leading-relaxed sm:mt-1 sm:text-xs">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}