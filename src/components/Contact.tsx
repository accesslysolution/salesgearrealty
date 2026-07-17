"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up to your CRM / WhatsApp API / Meta lead endpoint
    setSent(true);
  };

  return (
    <section id="contact" className="bg-ink py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Info */}
        <div>
          <Reveal>
            <span className="eyebrow !text-white/60">Get in touch</span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-white md:text-5xl">
              Tell us what you&apos;re looking for
            </h2>
            <p className="mt-5 max-w-md text-base text-white/70">
              Share your budget and preferred locality — we&apos;ll call back with a
              shortlist within one working day.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 space-y-6">
            {[
              {
                icon: MapPin,
                label: "Office",
                value: "Salesgear Realty, Wagholi, Pune, Maharashtra 412207",
              },
              { icon: Phone, label: "Phone", value: "+91 95525 79265" },
              { icon: Mail, label: "Email", value: "salesgearrealty@gmail.com" },
              { icon: Clock, label: "Hours", value: "10 AM – 7 PM, all days" },
            ].map((row) => (
              <div key={row.label} className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold">
                  <row.icon size={19} />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-white/50 uppercase">
                    {row.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white md:text-base">
                    {row.value}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.1}>
          <div className="border-t-4 border-gold bg-white p-8 shadow-card-lg md:p-10">
            {sent ? (
              <div className="grid min-h-[380px] place-items-center text-center">
                <div>
                  <span className="mx-auto mb-4 grid h-16 w-16 place-items-center bg-gold-soft text-gold-deep">
                    <Send size={28} />
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-ink">
                    Request received
                  </h3>
                  <p className="mt-2 text-sm text-slate">
                    We&apos;ll call you back within one working day.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="text-xs font-bold tracking-wider text-slate uppercase">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    className="mt-1.5 w-full border border-line bg-mist px-4 py-3 text-sm font-semibold text-ink outline-none transition-colors focus:border-gold"
                    placeholder="Your full name"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="text-xs font-bold tracking-wider text-slate uppercase">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      className="mt-1.5 w-full border border-line bg-mist px-4 py-3 text-sm font-semibold text-ink outline-none transition-colors focus:border-gold"
                      placeholder="+91"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-xs font-bold tracking-wider text-slate uppercase">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="mt-1.5 w-full border border-line bg-mist px-4 py-3 text-sm font-semibold text-ink outline-none transition-colors focus:border-gold"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="text-xs font-bold tracking-wider text-slate uppercase">
                    What are you looking for?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="mt-1.5 w-full resize-none border border-line bg-mist px-4 py-3 text-sm font-semibold text-ink outline-none transition-colors focus:border-gold"
                    placeholder="e.g. 3 BHK in Wagholi or NIBM, budget ₹1.2 Cr, ready to move"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red px-6 py-4 text-sm font-bold tracking-widest text-white transition-colors hover:bg-[#b52d22]"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}