"use client";

import type { HeroConfig, HeroCtaConfig } from "@/types/hero-config";
import { ToggleSwitch } from "@/components/admin/shared/ToggleSwitch";

const PAGES = [
  { href: "/clan", label: "ديوان الإمارة" },
  { href: "/profile", label: "السيرة والمسيرة" },
  { href: "/news", label: "الأخبار والمقالات" },
  { href: "/contact", label: "تواصل معنا" },
];

function BtnRow({ title, cta, onChange }: { title: string; cta: HeroCtaConfig; onChange: (c: HeroCtaConfig) => void }) {
  return (
    <div className="space-y-1.5 rounded-xl border border-slate-200 p-2.5 dark:border-slate-800">
      <div className="flex items-center justify-between text-[11px] font-black">
        <span>{title}</span>
        <button type="button" onClick={() => onChange({ ...cta, visible: !cta.visible })} className={`rounded-lg px-2 py-0.5 text-[10px] font-bold cursor-pointer ${cta.visible ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"}`}>{cta.visible ? "ظاهر" : "مخفي"}</button>
      </div>
      {cta.visible && (
        <div className="grid grid-cols-2 gap-1.5">
          <input value={cta.label} onChange={(e) => onChange({ ...cta, label: e.target.value })} placeholder="نص الزر" className="h-8 rounded-lg border px-2 text-[11px] font-bold dark:border-slate-700 dark:bg-slate-800" />
          <select value={cta.href} onChange={(e) => onChange({ ...cta, href: e.target.value })} className="h-8 rounded-lg border px-1.5 text-[11px] font-bold dark:border-slate-700 dark:bg-slate-800">
            {PAGES.map((p) => <option key={p.href} value={p.href}>{p.label}</option>)}
          </select>
        </div>
      )}
    </div>
  );
}

export function HeroCtaControls({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-2">
      <ToggleSwitch label="أزرار التصفح (CTA)" checked={config.showCta} onChange={(showCta) => onChange({ ...config, showCta })} hint="إظهار أو إخفاء الأزرار بالكامل" />
      {config.showCta && (
        <div className="space-y-2 ps-1">
          <BtnRow title="الزر الأول (الأخضر)" cta={config.primaryCta} onChange={(primaryCta) => onChange({ ...config, primaryCta })} />
          <BtnRow title="الزر الثاني (الفرعي)" cta={config.secondaryCta} onChange={(secondaryCta) => onChange({ ...config, secondaryCta })} />
        </div>
      )}
    </div>
  );
}
