"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Sparkles } from "lucide-react";
import { DEFAULT_SITE_LOGO, fetchSiteLogo, saveSiteLogo, LOGO_SHAPE_CLS, type SiteLogoConfig, type HeaderTheme } from "@/lib/data/logo";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";
import { ToggleSwitch } from "@/components/admin/shared/ToggleSwitch";

const SHAPES = [{ id: "rounded", l: "مستدير" }, { id: "circle", l: "دائري" }, { id: "square", l: "مربع" }] as const;
const THEMES: { id: HeaderTheme; l: string }[] = [{ id: "default", l: "تلقائي" }, { id: "emerald", l: "زمردي ملكي" }, { id: "white", l: "أبيض ناصع" }, { id: "dark", l: "داكن فخم" }];

export function LogoSettingsCard({ onSaved }: { onSaved?: () => void }) {
  const [logo, setLogo] = useState<SiteLogoConfig>(DEFAULT_SITE_LOGO);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => { fetchSiteLogo().then(setLogo); }, []);

  const handleSave = async () => {
    setSaving(true); setMsg("");
    const res = await saveSiteLogo({ ...logo, url: logo.url || "/HeroImg.png" });
    setSaving(false);
    setMsg(res.ok ? "تم تحديث الهيدر والشعار في جميع أنحاء الموقع!" : res.error || "تعذر الحفظ");
    if (res.ok) onSaved?.();
  };

  return (
    <div className="max-h-[85vh] overflow-y-auto space-y-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white"><Sparkles size={15} className="text-[#d4af37]" /> تعديل الهيدر والشعار والاسم</span>
        {logo.showLogoImage && logo.url && <img src={logo.url} alt="الشعار" style={{ width: Math.min(logo.size, 48), height: Math.min(logo.size, 48) }} className={`border border-emerald-500/30 object-contain p-0.5 ${LOGO_SHAPE_CLS[logo.shape]}`} />}
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div><label className="text-[11px] font-black">الاسم الرئيسي في الهيدر</label><input value={logo.brandName} onChange={(e) => setLogo({ ...logo, brandName: e.target.value })} className="mt-1 h-9 w-full rounded-xl border border-slate-200 px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800" /></div>
        <div><label className="text-[11px] font-black">الوصف أسفل الاسم</label><input value={logo.brandSubtitle} onChange={(e) => setLogo({ ...logo, brandSubtitle: e.target.value })} className="mt-1 h-9 w-full rounded-xl border border-slate-200 px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800" /></div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <ToggleSwitch label="إظهار صورة الشعار" checked={logo.showLogoImage} onChange={(showLogoImage) => setLogo({ ...logo, showLogoImage })} />
        <ToggleSwitch label="إظهار الوصف الفرعي" checked={logo.showSubtitle} onChange={(showSubtitle) => setLogo({ ...logo, showSubtitle })} />
      </div>
      {logo.showLogoImage && <ImageDropzone label="صورة الشعار (ارفع صورة جديدة أو عدّلها وقصّها)" value={logo.url} onChange={(url) => setLogo({ ...logo, url })} />}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div><div className="flex justify-between text-[11px] font-bold"><span>حجم الشعار</span><span dir="ltr" className="text-emerald-700">{logo.size}px</span></div><input type="range" min={28} max={68} value={logo.size} onChange={(e) => setLogo({ ...logo, size: Number(e.target.value) })} className="mt-1 w-full accent-emerald-700" /></div>
        <div className="flex items-center justify-between gap-1"><span className="text-[11px] font-bold">الشكل:</span><div className="flex gap-1">{SHAPES.map((s) => <button key={s.id} type="button" onClick={() => setLogo({ ...logo, shape: s.id })} className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${logo.shape === s.id ? "bg-[#03231c] text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{s.l}</button>)}</div></div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-[11px] font-bold">لون شريط الهيدر:</span><div className="flex flex-wrap gap-1">{THEMES.map((t) => <button key={t.id} type="button" onClick={() => setLogo({ ...logo, headerTheme: t.id })} className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${logo.headerTheme === t.id ? "bg-[#03231c] text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{t.l}</button>)}</div></div>
      {msg && <p className="text-xs font-black text-emerald-700 dark:text-emerald-400">{msg}</p>}
      <button disabled={saving} type="button" onClick={handleSave} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#03231c] py-2.5 text-xs font-black text-white shadow hover:bg-emerald-900 cursor-pointer">{saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} className="text-[#d4af37]" />} {saving ? "جاري الحفظ..." : "حفظ الهيدر والشعار"}</button>
    </div>
  );
}
