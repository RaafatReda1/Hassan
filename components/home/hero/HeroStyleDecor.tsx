import type { HeroConfig, HeroCtaStyle, HeroImageFrame } from "@/types/hero-config";

export const HERO_IMG_FRAME_CLS: Record<HeroImageFrame, string> = {
  clean: "rounded-2xl object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]",
  "gold-ring": "rounded-full border-4 border-[#d4af37] bg-gradient-to-b from-[#063b2f] to-[#021813] object-cover object-top shadow-[0_0_40px_rgba(212,175,55,0.3)] aspect-square",
  arch: "rounded-t-full rounded-b-2xl border-2 border-[#d4af37]/70 bg-gradient-to-b from-[#064e3b]/80 to-[#021813] p-2 object-contain shadow-2xl",
  "glass-card": "rounded-3xl border border-white/25 bg-white/10 p-3 backdrop-blur-md object-contain shadow-2xl",
};

export const HERO_CTA_PRIMARY_CLS: Record<HeroCtaStyle, string> = {
  emerald: "bg-gradient-to-r from-emerald-800 to-emerald-700 text-white shadow-md",
  gold: "bg-gradient-to-r from-[#d4af37] via-[#f0cf65] to-[#c9a028] text-[#03231c] shadow-lg shadow-[#d4af37]/25",
  "outline-luxury": "border-2 border-[#d4af37] bg-transparent text-[#f0cf65] hover:bg-[#d4af37]/15",
};

export function HeroStyleDecor({ config }: { config: HeroConfig }) {
  const s = config.heroStyle || "classic";
  if (s === "classic") return null;

  if (s === "royal-frame") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-3 rounded-2xl border border-[#d4af37]/40" />
        <div className="absolute inset-5 rounded-xl border border-[#d4af37]/15" />
      </div>
    );
  }
  if (s === "spotlight") {
    return <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_60%_70%_at_30%_50%,rgba(212,175,55,0.22),transparent_70%)]" />;
  }
  if (s === "glass-luxury") {
    return <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_85%_15%,rgba(16,185,129,0.22),transparent_45%),radial-gradient(circle_at_15%_85%,rgba(212,175,55,0.18),transparent_45%)]" />;
  }
  if (s === "editorial-split") {
    return <div aria-hidden="true" className="pointer-events-none absolute inset-y-8 start-4 z-[1] w-1.5 rounded-full bg-gradient-to-b from-[#d4af37] via-emerald-700 to-[#d4af37]" />;
  }
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />;
}
