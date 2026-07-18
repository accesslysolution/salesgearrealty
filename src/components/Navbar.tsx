"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // ── State to track the active section ID ──
  const [activeSection, setActiveSection] = useState("");

  // Handle background blur on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── IntersectionObserver to highlight active link on scroll ──
  useEffect(() => {
    // Extract section IDs without the '#' (e.g., "home", "about")
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section that is currently most visible in the viewport
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length > 0) {
          // Sort by intersection ratio to get the most dominant section on screen
          visibleSections.sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );
          setActiveSection(`#${visibleSections[0].target.id}`);
        }
      },
      {
        // Trigger when a section reaches roughly the middle of the screen
        rootMargin: "-20% 0px -40% 0px",
        threshold: [0.1, 0.3, 0.5, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4 lg:py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Glassmorphism Container ── */}
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-500 rounded-2xl border px-5 py-3.5 lg:px-6 ${
            scrolled
              ? "bg-ink/80 border-gold/30 shadow-2xl backdrop-blur-xl"
              : "bg-ink/50 border-white/15 shadow-lg backdrop-blur-md hover:border-white/25"
          }`}
        >
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3 group" aria-label="Salesgear home">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-gold/40 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.avif"
                alt="Salesgear Logo"
                fill
                sizes="36px"
                className="object-contain p-1"
                priority
              />
            </div>
            <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
              Sales<span className="text-gold">gear</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => {
              const isActive = activeSection === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setActiveSection(l.href)}
                  className={`group relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-gold font-semibold"
                      : "text-white/80 hover:text-gold"
                  }`}
                >
                  {l.label}
                  {/* Underline grows on hover AND stays expanded when active */}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-gold transition-all duration-300 ${
                      isActive ? "w-full shadow-[0_0_8px_rgba(201,168,76,0.6)]" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="tel:+919552579265"
              className="flex items-center gap-2 text-xs font-semibold tracking-wider text-white/80 uppercase transition-colors hover:text-gold"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/5 border border-white/10 text-gold">
                <Phone size={13} />
              </span>
              +91 95525 79265
            </a>
            <Link
              href="#contact"
              className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg border border-gold bg-gold px-5 py-2 text-xs font-bold tracking-wider text-ink uppercase transition-all duration-300 hover:bg-transparent hover:text-gold hover:shadow-[0_0_20px_rgba(214,164,25,0.3)]"
            >
              <span>Book a Visit</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu (Frosted glass overlay) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:hidden"
          >
            <nav
              className="overflow-hidden rounded-2xl border border-gold/30 bg-ink/95 p-5 shadow-2xl backdrop-blur-2xl"
              aria-label="Mobile"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((l) => {
                  const isActive = activeSection === l.href;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => {
                        setActiveSection(l.href);
                        setOpen(false);
                      }}
                      className={`rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 flex items-center justify-between ${
                        isActive
                          ? "bg-gold/15 text-gold border border-gold/30 font-semibold"
                          : "text-white/85 hover:bg-white/5 hover:text-gold"
                      }`}
                    >
                      {l.label}
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(201,168,76,0.8)]" />
                      )}
                    </Link>
                  );
                })}

                <div className="my-3 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                <a
                  href="tel:+919552579265"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-semibold text-white/90"
                >
                  <Phone size={15} className="text-gold" />
                  +91 95525 79265
                </a>

                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gold py-3.5 text-center text-sm font-bold tracking-wide text-ink uppercase shadow-lg"
                >
                  <span>Book a Visit</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}