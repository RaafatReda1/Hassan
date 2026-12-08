import { Pause } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { PausedAmbientLights } from "./PausedAmbientLights";

export function PausedScreen() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#03090c] px-4 py-10 text-white">
      <PausedAmbientLights />
      <div className="animate-luxury-fade relative z-10 w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:p-11">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent" />
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3.5 py-1.5 text-[11px] font-bold text-[#f4e4b2]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4af37] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d4af37]" />
          </span>
          <span>متوقف مؤقتاً • Temporarily Paused</span>
        </div>
        <div className="relative mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#d4af37]/50 bg-gradient-to-br from-[#08382c] to-[#02120e] shadow-[0_0_40px_rgba(212,175,55,0.22)]">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-full bg-[#d4af37]/15 blur-xl" />
          <Pause size={30} className="relative z-10 text-[#f4e4b2]" />
        </div>
        <h1 className="mt-6 bg-gradient-to-b from-white via-white to-[#f4e4b2] bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl">
          التطبيق متوقف مؤقتاً
        </h1>
        <p dir="ltr" className="mt-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#d4af37]/80">
          This App Is Currently Paused
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-300/90">
          نعتذر عن الإزعاج، التطبيق والموقع في حالة إيقاف مؤقت حالياً. سنعود للعمل قريباً بإذن الله.
        </p>
        <div aria-hidden="true" className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
        <div className="space-y-1">
          <p className="text-sm font-black text-white">{siteConfig.name}</p>
          <p className="text-xs font-medium text-emerald-300/75">{siteConfig.clanName}</p>
        </div>
      </div>
    </section>
  );
}
