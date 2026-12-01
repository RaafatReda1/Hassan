"use client";

import { Eye, Phone, MapPin } from "lucide-react";

interface Props {
  siteName: string;
  primaryColor: string;
  secondaryColor: string;
  phone: string;
  address: string;
}

export function ThemeLivePreview({ siteName, primaryColor, secondaryColor, phone, address }: Props) {
  return (
    <div className="space-y-2.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
      <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Eye size={14} className="text-emerald-600" /> معاينة حية لشكل ألوان الموقع أمام الزوار</span>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#fafbfc] dark:border-slate-700">
        <div className="flex items-center justify-between border-b bg-white px-4 py-2.5">
          <span style={{ color: primaryColor }} className="text-xs font-black">{siteName || "الموقع الرسمي"}</span>
          <div className="flex gap-2 text-[10px] font-bold text-slate-500"><span>الرئيسية</span><span>السيرة</span><span>الإمارة</span></div>
        </div>
        <div className="space-y-3 p-4">
          <span style={{ backgroundColor: `${secondaryColor}22`, color: primaryColor, borderColor: secondaryColor }} className="inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-black">الأمانة العامة • رئاسة الإمارة الجنيدية</span>
          <h4 className="text-sm font-black text-slate-900">حسن الفرحات الجنيدي</h4>
          <p className="text-[11px] text-slate-500">هكذا ستظهر الأزرار والعناوين والألوان في الموقع الحقيقي بعد الحفظ.</p>
          <div className="flex gap-2">
            <span style={{ backgroundColor: primaryColor }} className="rounded-lg px-3.5 py-1.5 text-[10px] font-black text-white shadow-xs">ديوان رئاسة الإمارة</span>
            <span style={{ borderColor: secondaryColor, color: primaryColor }} className="rounded-lg border-2 bg-white px-3.5 py-1.5 text-[10px] font-black">السيرة والمسيرة</span>
          </div>
        </div>
        <div style={{ backgroundColor: primaryColor }} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[10px] font-bold text-white/90">
          <span className="inline-flex items-center gap-1"><MapPin size={11} /> {address || "العراق - البغدادية"}</span>
          <span className="inline-flex items-center gap-1" dir="ltr"><Phone size={11} /> {phone || "+964"}</span>
        </div>
      </div>
    </div>
  );
}
