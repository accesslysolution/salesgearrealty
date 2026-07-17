"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ShieldCheck, Handshake, Brain, ArrowRight, ArrowLeft, Building2, TrendingUp } from "lucide-react";

// ── Slide content mapped to your 4 AVIF images ────────────────
const SLIDES = [
  {
    lines: ["We make your", "property dreams", "come true."],
    highlight: 1, // which line gets the gold treatment
    subtitle:
      "Salesgear is a proptech channel partner delivering end-to-end realty solutions across Pune.",
    image: "/images/hero1.avif",
    icons: [
      { icon: ShieldCheck, text: "Secured Properties", desc: "RERA-verified inventory with clean legal titles." },
      { icon: Handshake, text: "Trusted Partnerships", desc: "Direct builder rates with zero broker markup." },
      { icon: Brain, text: "Proptech Solutions", desc: "Data-driven matching for your exact needs." },
    ],
    cta: null as string | null,
  },
  {
    lines: ["Grow your CP business", "with our exclusive", "mandate projects."],
    highlight: 2,
    subtitle:
      "Salesgear accelerates channel partner growth with technology, AI-driven leads, and on-ground sales support.",
    image: "/images/hero2.avif",
    icons: [
      { icon: TrendingUp, text: "Accelerated Growth", desc: "High-converting mandate projects to scale revenue." },
      { icon: Brain, text: "AI-Driven Leads", desc: "Pre-qualified buyer pipeline delivered weekly." },
      { icon: Handshake, text: "On-Ground Support", desc: "Dedicated closing teams at every project site." },
    ],
    cta: "JOIN US FOR GROWTH",
  },
  {
    lines: ["AI-powered discovery", "for premium Pune", "residential spaces."],
    highlight: 0,
    subtitle:
      "Leverage our proprietary data engine to match buyers with high-yield real estate investments effortlessly.",
    image: "/images/hero3.avif",
    icons: [
      { icon: Brain, text: "AI-Matched Leads", desc: "Smart algorithms pairing budgets to micro-markets." },
      { icon: TrendingUp, text: "High ROI Mandates", desc: "Curated corridors with proven capital appreciation." },
      { icon: Building2, text: "Prime Locations", desc: "Focusing exclusively on Wagholi and NIBM." },
    ],
    cta: null as string | null,
  },
  {
    lines: ["End-to-end support", "from booking right", "to possession."],
    highlight: 2,
    subtitle:
      "Our dedicated on-ground sales force and legal experts ensure seamless closing for every transaction.",
    image: "/images/hero4.avif",
    icons: [
      { icon: ShieldCheck, text: "Legal Desk Screening", desc: "Sanctioned plans checked before you visit." },
      { icon: Handshake, text: "Loan Assistance", desc: "Fast-tracked sanctions with top banking partners." },
      { icon: Building2, text: "Seamless Handover", desc: "Dedicated support through registration day." },
    ],
    cta: "EXPLORE PROJECTS",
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

  // Entrance + per-slide "in" animation
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      // Increased target opacity from 0.4 to 0.65 for a clearer background
      tl.fromTo(".hero-bg-img", { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 0.65, duration: 1.2 })
        .fromTo(".hero-line", { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.1 }, "-=0.9")
        .fromTo(".hero-sub", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.5")
        .fromTo(".hero-feature-card", { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, "-=0.4");
    }, scope);
    return () => ctx.revert();
  }, [slide]);

  // One-time entrance for badge + nav
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-badge", { scale: 0.85, opacity: 0, duration: 0.5, ease: "power3.out" });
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
      tl.to(".hero-line", { yPercent: -110, duration: 0.35, stagger: 0.06 })
        .to([".hero-sub", ".hero-feature-card"], { opacity: 0, x: -12, duration: 0.3 }, "-=0.25")
        .to(".hero-bg-img", { opacity: 0, scale: 0.98, duration: 0.4 }, "-=0.3");
    }, scope);
  }, []);

  const d = SLIDES[slide];

  return (
    <section id="home" ref={scope} className="relative min-h-[90vh] overflow-hidden bg-ink pt-32 pb-20 flex items-center lg:pt-40 lg:pb-28">
      {/* ── Background Image Layer ── */}
      <div className="absolute inset-0 z-0 bg-ink">
        <Image
          key={d.image}
          src={d.image}
          alt={`Salesgear background visual ${slide + 1}`}
          fill
          sizes="100vw"
          /* Increased from opacity-40 to opacity-65; removed mix-blend-luminosity if you want natural colors */
          className="hero-bg-img object-cover opacity-65"
          priority
        />
        {/* Lightened dark gradients: keeps text readable on left while letting the image show clearly on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      {/* Ambient gold glow */}
      <div className="absolute -top-32 -right-32 z-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" aria-hidden />

      {/* ── Content Grid ── */}
      <div className="relative z-10 mx-auto grid max-w-7xl w-full items-center gap-14 px-5 lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-8">
        {/* Text column */}
        <div className="max-w-2xl">
          <p className="hero-badge mb-6 inline-flex items-center gap-2 border border-gold/40 bg-ink/50 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-gold uppercase backdrop-blur-md">
            <span className="h-1.5 w-1.5 bg-red" />
            RERA-certified channel partner · Pune
          </p>

          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {d.lines.map((line, i) => (
              <span key={`${slide}-${i}`} className="block overflow-hidden">
                <span className={`hero-line block ${i === d.highlight ? "text-gold" : ""}`}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-6 max-w-xl text-base text-white/80 md:text-lg">
            {d.subtitle}
          </p>

          {d.cta && (
            <a
              href="#contact"
              className="hero-sub mt-8 inline-flex items-center gap-2 bg-red px-7 py-4 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#b52d22]"
            >
              {d.cta}
              <ArrowRight size={17} />
            </a>
          )}

          {/* Slide nav */}
          <div className="slide-nav mt-10 flex items-center gap-4">
            <button
              onClick={() => goTo(-1)}
              aria-label="Previous slide"
              className="grid h-11 w-11 place-items-center border border-white/20 bg-ink/40 text-white/70 backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => goTo(1)}
              aria-label="Next slide"
              className="grid h-11 w-11 place-items-center border border-white/20 bg-ink/40 text-white/70 backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowRight size={18} />
            </button>
            <div className="ml-2 flex gap-2" aria-hidden>
              {SLIDES.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 transition-all duration-300 ${
                    i === slide ? "w-8 bg-gold" : "w-3 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Visual column (Glassmorphism Feature Cards) ── */}
        <div className="mx-auto w-full max-w-md lg:mx-0 lg:w-[400px]">
          {d.icons && (
            <div className="grid gap-3">
              {d.icons.map((item) => (
                <div
                  key={item.text}
                  /* Slightly more transparent card background (bg-ink/40) so the background image shows through nicely */
                  className="hero-feature-card flex items-start gap-4 border border-gold/30 bg-ink/40 p-5 backdrop-blur-md shadow-xl transition-all hover:border-gold/60 hover:bg-ink/60"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center bg-white/5 text-gold border border-gold/20">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold tracking-wider text-white uppercase">
                      {item.text}
                    </h3>
                    <p className="mt-1 text-xs text-white/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}