"use client";

import { chipCls } from "@/lib/utils/ui-selection";
import type { HeroConfig, HeroImageSize } from "@/types/hero-config";
import { ToggleSwitch } from "@/components/admin/shared/ToggleSwitch";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";
import { HeroCtaControls } from "./HeroCtaControls";

const SIZES: { id: HeroImageSize; label: string }[] = [
  { id: "sm", label: "صغير" },
  { id: "md", label: "متوسط" },
  { id: "lg", label: "كبير" },
];

export function HeroTabParts({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-2.5">
      <ToggleSwitch label="الصورة الشخصية" checked={config.showHeroImage} onChange={(showHeroImage) => onChange({ ...config, showHeroImage })} hint="يمكنك إخفاؤها أو استبدالها بأي صورة" />
      {config.showHeroImage && (
        <div className="space-y-2 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
          <ImageDropzone label="تغيير الصورة الشخصية" value={config.heroImage} onChange={(heroImage) => onChange({ ...config, heroImage })} />
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">حجم الصورة:</span>
            <div className="flex gap-1">
              {SIZES.map((s) => (
                <button key={s.id} type="button" aria-pressed={config.heroImageSize === s.id} onClick={() => onChange({ ...config, heroImageSize: s.id })} className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${chipCls(config.heroImageSize === s.id)}`}>{s.label}</button>
              ))}
            </div>
          </div>
        </div>
      )}
      <ToggleSwitch label="العنوان الرئيسي (الاسم)" checked={config.showTitle} onChange={(showTitle) => onChange({ ...config, showTitle })} />
      <ToggleSwitch label="الصفة والمنصب الرسمي" checked={config.showSubtitle} onChange={(showSubtitle) => onChange({ ...config, showSubtitle })} />
      <ToggleSwitch label="النبذة التعريفية" checked={config.showBio} onChange={(showBio) => onChange({ ...config, showBio })} />
      <HeroCtaControls config={config} onChange={onChange} />
    </div>
  );
}
