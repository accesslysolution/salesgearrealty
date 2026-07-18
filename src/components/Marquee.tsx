"use client";

import { LOCATIONS } from "@/lib/data";

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden border-y border-gold-deep/30 bg-gold py-3.5 px-2 sm:px-6" aria-hidden>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        {LOCATIONS.map((l, i) => (
          <div
            key={l}
            className="relative flex flex-1 items-center justify-center px-1 sm:px-4"
          >
            {/* Upgraded from font-bold to font-black for maximum boldness */}
            <span className="text-center text-[11px] font-black tracking-[0.15em] text-ink uppercase sm:text-xs md:text-sm md:tracking-[0.2em] truncate">
              {l}
            </span>
            
            {i !== LOCATIONS.length - 1 && (
              <span className="absolute -right-0.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 shrink-0 rotate-45 bg-red sm:-right-1" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}