"use client";

import type { HeaderTheme, SiteLogoConfig } from "@/lib/data/logo";
import { chipCls } from "@/lib/utils/ui-selection";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";
import { ToggleSwitch } from "@/components/admin/shared/ToggleSwitch";

const SHAPES = [{ id: "rounded", l: "مستدير" }, { id: "circle", l: "دائري" }, { id: "square", l: "مربع" }] as const;
const THEMES: { id: HeaderTheme; l: string }[] = [{ id: "default", l: "تلقائي" }, { id: "emerald", l: "زمردي ملكي" }, { id: "white", l: "أبيض ناصع" }, { id: "dark", l: "داكن فخم" }];

export function SettingsTabIdentity({ logo, onChange }: { logo: SiteLogoConfig; onChange: (l: SiteLogoConfig) => void }) {
  return (
    <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
      <h3 className="text-sm font-black text-slate-900 dark:text-white">الاسم الرسمي والشعار وشريط الهيدر</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">الاسم الرئيسي</label><input value={logo.brandName} onChange={(e) => onChange({ ...logo, brandName: e.target.value })} className="mt-1 h-9 w-full rounded-xl border border-slate-200 px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800" /></div>
        <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">الوصف أسفل الاسم</label><input value={logo.brandSubtitle} onChange={(e) => onChange({ ...logo, brandSubtitle: e.target.value })} className="mt-1 h-9 w-full rounded-xl border border-slate-200 px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800" /></div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <ToggleSwitch label="إظهار صورة الشعار" checked={logo.showLogoImage} onChange={(showLogoImage) => onChange({ ...logo, showLogoImage })} />
        <ToggleSwitch label="إظهار الوصف الفرعي" checked={logo.showSubtitle} onChange={(showSubtitle) => onChange({ ...logo, showSubtitle })} />
      </div>
      {logo.showLogoImage && <ImageDropzone label="صورة الشعار (رفع أو تعديل وقص وإزالة خلفية)" value={logo.url} onChange={(url) => onChange({ ...logo, url })} />}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
        <div><div className="flex justify-between text-xs font-bold"><span>حجم الشعار</span><span dir="ltr" className="text-emerald-700">{logo.size}px</span></div><input type="range" min={28} max={68} value={logo.size} onChange={(e) => onChange({ ...logo, size: Number(e.target.value) })} className="mt-1 w-full accent-emerald-700" /></div>
        <div className="flex items-center justify-between gap-2"><span className="text-xs font-bold">شكل الشعار:</span><div className="flex gap-1">{SHAPES.map((s) => <button key={s.id} type="button" aria-pressed={logo.shape === s.id} onClick={() => onChange({ ...logo, shape: s.id })} className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${chipCls(logo.shape === s.id)}`}>{s.l}</button>)}</div></div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-800">
        <span className="text-xs font-bold">لون الشريط العلوي (الهيدر):</span>
        <div className="flex flex-wrap gap-1">{THEMES.map((t) => <button key={t.id} type="button" aria-pressed={logo.headerTheme === t.id} onClick={() => onChange({ ...logo, headerTheme: t.id })} className={`rounded-xl px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${chipCls(logo.headerTheme === t.id)}`}>{t.l}</button>)}</div>
      </div>
    </div>
  );
}
