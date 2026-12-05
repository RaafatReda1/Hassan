"use client";

import { chipCls } from "@/lib/utils/ui-selection";
import type { HeroConfig, HeroCtaStyle, HeroImageFrame, HeroVisualStyle } from "@/types/hero-config";

const FRAMES: { id: HeroImageFrame; l: string }[] = [{ id: "clean", l: "بدون إطار" }, { id: "gold-ring", l: "وسام دائري" }, { id: "arch", l: "قوس مذهّب" }, { id: "glass-card", l: "بطاقة زجاجية" }];
const STYLES: { id: HeroVisualStyle; l: string }[] = [{ id: "classic", l: "كلاسيكي" }, { id: "royal-frame", l: "إطار ملكي" }, { id: "spotlight", l: "إضاءة استوديو" }, { id: "glass-luxury", l: "توهج زجاجي" }, { id: "editorial-split", l: "شريط تحريري" }, { id: "cinematic", l: "تدرج سينمائي" }];
const CTAS: { id: HeroCtaStyle; l: string }[] = [{ id: "emerald", l: "زمردي" }, { id: "gold", l: "ذهبي ملكي" }, { id: "outline-luxury", l: "مفرّغ مذهّب" }];

function ChipRow<T extends string>({ title, list, val, onPick }: { title: string; list: { id: T; l: string }[]; val: T; onPick: (v: T) => void }) {
  return (
    <div className="space-y-1.5">
      <span className="block text-[11px] font-black text-slate-700 dark:text-slate-200">{title}</span>
      <div className="flex flex-wrap gap-1">
        {list.map((it) => (
          <button key={it.id} type="button" aria-pressed={val === it.id} onClick={() => onPick(it.id)} className={`rounded-xl px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${chipCls(val === it.id)}`}>
            {it.l}
          </button>
        ))}
      </div>
    </div>
  );
}

export function HeroStyleControls({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-3 border-t border-slate-200 pt-3 dark:border-slate-800">
      <ChipRow title="إطار الصورة الشخصية" list={FRAMES} val={config.imageFrame || "clean"} onPick={(imageFrame) => onChange({ ...config, imageFrame, templateId: undefined })} />
      <ChipRow title="نمط الزخرفة والإضاءة" list={STYLES} val={config.heroStyle || "classic"} onPick={(heroStyle) => onChange({ ...config, heroStyle, templateId: undefined })} />
      <ChipRow title="شكل الزر الرئيسي" list={CTAS} val={config.ctaStyle || "emerald"} onPick={(ctaStyle) => onChange({ ...config, ctaStyle, templateId: undefined })} />
    </div>
  );
}
