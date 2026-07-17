"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { NAV_LINKS, FOOTER_BLURB } from "@/lib/data";

// Updated socials with real links and LinkedIn added (Twitter/X removed)
const SOCIALS = [
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/p/SalesGear-Realty-61589242733195/" },
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/salesgearrealty/" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/company/salesgear-realty/" },
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/919552579265" },
];

export default function Footer() {
  return (
    <footer className="bg-ink-2 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <Link href="#home" className="flex items-center gap-3 group" aria-label="Salesgear home">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-gold/40 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.avif"
                alt="Salesgear Logo"
                fill
                sizes="36px"
                className="object-contain p-1"
              />
            </div>
            <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">
              Sales<span className="text-gold">gear</span>
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/60">{FOOTER_BLURB}</p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center border border-white/15 text-white/70 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <nav aria-label="Footer">
          <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Explore</h3>
          <ul className="mt-5 space-y-3">
            {[...NAV_LINKS, { label: "Privacy Policy", href: "#" }, { label: "Terms & Conditions", href: "#" }].map(
              (l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li>Salesgear Realty, Wagholi, Pune, Maharashtra 412207</li>
            <li>
              <a href="tel:+919552579265" className="transition-colors hover:text-gold">
                +91 95525 79265
              </a>
            </li>
            <li>
              <a href="mailto:salesgearrealty@gmail.com" className="transition-colors hover:text-gold">
                salesgearrealty@gmail.com
              </a>
            </li>
            <li>10 AM – 7 PM (all days)</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Newsletter</h3>
          <p className="mt-5 text-sm text-white/60">
            Market updates and new launches — one email a month, no spam.
          </p>
          <div className="mt-5 flex">
            <input
              type="email"
              placeholder="Your email"
              aria-label="Email for newsletter"
              className="w-full border border-white/15 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-gold"
            />
            <button className="shrink-0 bg-gold px-5 text-sm font-bold text-ink transition-colors hover:bg-gold-deep hover:text-white">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-white/40 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Salesgear. All rights reserved.</p>
          <p>
            Built with <span className="text-red">♥</span> in Pune
          </p>
        </div>
      </div>
    </footer>
  );
}