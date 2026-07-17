import { LOCATIONS } from "@/lib/data";

export default function Marquee() {
  const items = [...LOCATIONS, ...LOCATIONS];
  return (
    <div className="overflow-hidden border-y border-gold-deep/30 bg-gold py-3" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {items.map((l, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-bold tracking-[0.2em] text-ink uppercase">
            {l}
            <span className="h-1.5 w-1.5 rotate-45 bg-red" />
          </span>
        ))}
      </div>
    </div>
  );
}
