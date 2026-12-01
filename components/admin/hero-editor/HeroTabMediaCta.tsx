"use client";

import type { HeroConfig, HeroCtaConfig } from "@/types/hero-config";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";

const DESTINATIONS = [
  { href: "/clan", label: "صفحة ديوان الإمارة" },
  { href: "/profile", label: "صفحة السيرة والمسيرة" },
  { href: "/news", label: "صفحة الأخبار والمقالات" },
  { href: "/contact", label: "صفحة تواصل معنا" },
];

function CtaRow({ title, cta, onUpdate }: { title: string; cta: HeroCtaConfig; onUpdate: (c: HeroCtaConfig) => void }) {
  return (
    <div className="space-y-2 rounded-xl border border-slate-200 p-2.5 dark:border-slate-800">
      <label className="flex cursor-pointer items-center justify-between text-xs font-black">
        <span>{title}</span>
        <input type="checkbox" checked={cta.visible} onChange={(e) => onUpdate({ ...cta, visible: e.target.checked })} className="h-4 w-4 accent-emerald-700" />
      </label>
      {cta.visible && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <input value={cta.label} onChange={(e) => onUpdate({ ...cta, label: e.target.value })} placeholder="نص الزر" className="h-9 rounded-lg border px-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800" />
          <select value={cta.href} onChange={(e) => onUpdate({ ...cta, href: e.target.value })} className="h-9 rounded-lg border px-2 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
            {DESTINATIONS.map((d) => <option key={d.href} value={d.href}>{d.label}</option>)}
          </select>
        </div>
      )}
    </div>
  );
}

export function HeroTabMediaCta({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-3">
      <div className="space-y-2 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
        <label className="flex cursor-pointer items-center justify-between text-xs font-black">
          <span>إظهار الصورة الشخصية في الواجهة</span>
          <input type="checkbox" checked={config.showHeroImage} onChange={(e) => onChange({ ...config, showHeroImage: e.target.checked })} className="h-5 w-5 accent-emerald-700" />
        </label>
        {config.showHeroImage && <ImageDropzone label="الصورة الشخصية" value={config.heroImage} onChange={(url) => onChange({ ...config, heroImage: url })} hint="اسحب صورة شخصية أو اختر من المكتبة" />}
      </div>
      <div className="space-y-2 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
        <label className="flex cursor-pointer items-center justify-between text-xs font-black">
          <span>إظهار أزرار التصفح (CTA)</span>
          <input type="checkbox" checked={config.showCta} onChange={(e) => onChange({ ...config, showCta: e.target.checked })} className="h-5 w-5 accent-emerald-700" />
        </label>
        {config.showCta && <><CtaRow title="الزر الأول (الأخضر)" cta={config.primaryCta} onUpdate={(c) => onChange({ ...config, primaryCta: c })} /><CtaRow title="الزر الثاني (الفرعي)" cta={config.secondaryCta} onUpdate={(c) => onChange({ ...config, secondaryCta: c })} /></>}
      </div>
    </div>
  );
}
