import { Pause } from "lucide-react";
import { PausedAmbientLights } from "./PausedAmbientLights";

export function PausedScreen() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black px-4 py-10 text-white">
      <PausedAmbientLights />
      <div className="animate-luxury-fade relative z-10 w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-11">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold text-zinc-200">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <span>متوقف مؤقتاً • Paused</span>
        </div>
        <div className="relative mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] shadow-[0_0_40px_rgba(255,255,255,0.08)]">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-full bg-white/10 blur-xl" />
          <Pause size={28} className="relative z-10 text-zinc-100" />
        </div>
        <h1 className="mt-6 text-2xl font-black tracking-tight text-white sm:text-3xl">
          التطبيق متوقف مؤقتاً
        </h1>
        <p dir="ltr" className="mt-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-zinc-400">
          This App Is Currently Paused
        </p>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
          التطبيق متوقف مؤقتاً حالياً، يرجى المحاولة لاحقاً.
        </p>
      </div>
    </section>
  );
}
