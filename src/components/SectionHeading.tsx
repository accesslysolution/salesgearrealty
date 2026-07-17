import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
}: Props) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls} mb-12 md:mb-16`}>
      <span className={`eyebrow ${dark ? "!text-white/60" : ""}`}>{eyebrow}</span>
      <h2
        className={`font-[family-name:var(--font-display)] text-3xl md:text-5xl font-semibold leading-tight ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`max-w-2xl text-base md:text-lg ${dark ? "text-white/70" : "text-slate"}`}>
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
