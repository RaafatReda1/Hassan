"use client";

import { Plus } from "lucide-react";
import type { HeroConfig } from "@/types/hero-config";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
}

export function HeroHiddenBar({ config, onChange }: Props) {
  const hidden: { label: string; restore: () => void }[] = [];
  if (!config.showTitle) hidden.push({ label: "العنوان الرئيسي", restore: () => onChange({ ...config, showTitle: true }) });
  if (!config.showSubtitle) hidden.push({ label: "الصفة والمنصب", restore: () => onChange({ ...config, showSubtitle: true }) });
  if (!config.showBio) hidden.push({ label: "النبذة التعريفية", restore: () => onChange({ ...config, showBio: true }) });
  if (!config.showHeroImage) hidden.push({ label: "الصورة الشخصية", restore: () => onChange({ ...config, showHeroImage: true }) });
  if (!config.showCta || !config.primaryCta.visible) hidden.push({ label: "الزر الرئيسي", restore: () => onChange({ ...config, showCta: true, primaryCta: { ...config.primaryCta, visible: true } }) });
  if (!config.showCta || !config.secondaryCta.visible) hidden.push({ label: "الزر الفرعي", restore: () => onChange({ ...config, showCta: true, secondaryCta: { ...config.secondaryCta, visible: true } }) });

  if (hidden.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
      <span className="text-[11px] font-black text-slate-500">أجزاء مخفية (اضغط لإرجاعها):</span>
      {hidden.map((item) => (
        <button key={item.label} type="button" onClick={item.restore} className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 cursor-pointer">
          <Plus size={12} /> {item.label}
        </button>
      ))}
    </div>
  );
}
