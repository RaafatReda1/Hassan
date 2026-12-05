"use client";

import { Eye, Phone, MapPin } from "lucide-react";
import { LOGO_SHAPE_CLS, type SiteLogoConfig } from "@/lib/data/logo";

interface Props { logo: SiteLogoConfig; primaryColor: string; secondaryColor: string; phone: string; address: string; footerCopyright: string; }

const HDR_BG = { default: "bg-white text-slate-900", white: "bg-white text-slate-900", emerald: "bg-[#03231c] text-white", dark: "bg-slate-950 text-white" } as const;

export function ThemeLivePreview({ logo, primaryColor, secondaryColor, phone, address, footerCopyright }: Props) {
  return (
    <div className="space-y-2.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
      <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Eye size={14} className="text-emerald-600" /> معاينة حية لشكل الموقع</span>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#fafbfc] dark:border-slate-700">
        <div className={`flex items-center justify-between border-b px-3 py-2 ${HDR_BG[logo.headerTheme || "default"]}`}>
          <div className="flex items-center gap-2 min-w-0">
            {logo.showLogoImage && <img src={logo.url || "/HeroImg.png"} alt="الشعار" className={`h-7 w-7 shrink-0 border border-emerald-500/30 object-contain ${LOGO_SHAPE_CLS[logo.shape]}`} />}
            <div className="min-w-0 leading-tight">
              <span className="block truncate text-[11px] font-black">{logo.brandName || "الموقع الرسمي"}</span>
              {logo.showSubtitle && <span className="block truncate text-[9px] opacity-75">{logo.brandSubtitle}</span>}
            </div>
          </div>
          <div className="flex shrink-0 gap-1.5 text-[9px] font-bold opacity-65"><span>الرئيسية</span><span>السيرة</span><span>التواصل</span></div>
        </div>
        <div className="space-y-2.5 p-4">
          <span style={{ backgroundColor: `${secondaryColor}22`, color: primaryColor, borderColor: secondaryColor }} className="inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-black">الأمانة العامة • رئاسة الإمارة الجنيدية</span>
          <h4 className="text-sm font-black text-slate-900">{logo.brandName || "حسن الفرحات الجنيدي"}</h4>
          <p className="text-[11px] text-slate-500">تحديث فوري لألوان الموقع وشريط الهيدر وأزرار التصفح.</p>
          <div className="flex gap-2">
            <span style={{ backgroundColor: primaryColor }} className="rounded-lg px-3 py-1.5 text-[10px] font-black text-white shadow-xs">ديوان الإمارة</span>
            <span style={{ borderColor: secondaryColor, color: primaryColor }} className="rounded-lg border-2 bg-white px-3 py-1.5 text-[10px] font-black">السيرة والمسيرة</span>
          </div>
        </div>
        <div style={{ backgroundColor: primaryColor }} className="space-y-1 px-3 py-2 text-[9px] font-bold text-white/90">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="inline-flex items-center gap-1"><MapPin size={10} /> {address || "العراق - البغدادية"}</span>
            {phone && <span className="inline-flex items-center gap-1" dir="ltr"><Phone size={10} /> {phone}</span>}
          </div>
          {footerCopyright && <p className="truncate opacity-75">{footerCopyright}</p>}
        </div>
      </div>
    </div>
  );
}
