"use client";

import { FileCheck2, Download } from "lucide-react";
import Reveal from "./Reveal";

export default function Rera() {
  return (
    <section className="bg-mist py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start gap-8 border-l-4 border-red bg-white p-8 shadow-card md:flex-row md:items-center md:justify-between lg:p-12">
            <div className="flex items-start gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center bg-gold-soft text-gold-deep">
                <FileCheck2 size={30} />
              </span>
              <div>
                <span className="eyebrow">Registered agency</span>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-ink md:text-3xl">
                  MahaRERA-certified company
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate md:text-base">
                  Salesgear operates as a registered real estate agent under the
                  Maharashtra Real Estate Regulatory Authority. Registration
                  No.&nbsp;AXXXXXXXXXXX — replace with your certificate number.
                </p>
              </div>
            </div>
            <a
              href="#"
              className="flex shrink-0 items-center gap-2 bg-ink px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-gold hover:text-ink"
            >
              <Download size={16} />
              View Certificate
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
