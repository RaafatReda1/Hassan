"use client";

import { Sparkles, Check } from "lucide-react";
import { cardSelectCls } from "@/lib/utils/ui-selection";
import { HERO_TEMPLATES, applyHeroTemplate } from "@/lib/templates/hero-templates";
import { HeroTemplateWireframe } from "./HeroTemplateWireframe";
import type { HeroConfig } from "@/types/hero-config";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
}

export function HeroTemplateStrip({ config, onChange }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-slate-100"><Sparkles size={14} className="text-[#d4af37]" /> قوالب الواجهة الرئيسية (تغيير التموضع والظهور والنمط بنقرة)</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {HERO_TEMPLATES.map((tpl) => {
          const active = config.templateId === tpl.id;
          return (
            <button key={tpl.id} type="button" onClick={() => onChange(applyHeroTemplate(config, tpl))} className={`relative space-y-1.5 rounded-xl p-2 text-start transition cursor-pointer ${cardSelectCls(active)}`}>
              {active && <span className="absolute top-1.5 end-1.5 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs dark:bg-emerald-500"><Check size={10} /></span>}
              <HeroTemplateWireframe wire={tpl.wire} />
              <span className="block truncate text-[11px] font-black text-slate-900 dark:text-white">{tpl.name}</span>
              <span className="block truncate text-[10px] text-slate-500 dark:text-slate-400">{tpl.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
