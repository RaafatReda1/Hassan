"use client";

import { Sparkles } from "lucide-react";
import { HERO_TEMPLATES } from "@/lib/templates/hero-templates";
import type { HeroConfig } from "@/types/hero-config";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
}

export function HeroTemplateStrip({ config, onChange }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-black text-slate-700 dark:text-slate-200">
        <Sparkles size={13} className="text-[#d4af37]" /> قوالب جاهزة للواجهة الرئيسية (Hero)
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {HERO_TEMPLATES.map((tpl) => {
          const active = config.fullWidth === tpl.patch.fullWidth && config.coverFit === tpl.patch.coverFit && config.textBackdrop === tpl.patch.textBackdrop;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onChange({ ...config, ...tpl.patch })}
              className={`rounded-xl border-2 px-3 py-2 text-start transition cursor-pointer ${active ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40" : "border-slate-200 hover:border-emerald-400 dark:border-slate-800"}`}
            >
              <span className="block text-[11px] font-black text-slate-900 dark:text-white">{tpl.name}</span>
              <span className="block text-[10px] text-slate-500">{tpl.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
