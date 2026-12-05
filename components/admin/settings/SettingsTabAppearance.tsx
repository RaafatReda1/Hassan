"use client";

import { SITE_TEMPLATES, type SiteTemplate } from "@/lib/templates/site-templates";
import { SiteTemplateCard } from "@/components/templates/SiteTemplateCard";

interface Props {
  templateId: string; primary: string; secondary: string;
  onTemplate: (t: SiteTemplate) => void; onPrimary: (v: string) => void; onSecondary: (v: string) => void;
}

export function SettingsTabAppearance({ templateId, primary, secondary, onTemplate, onPrimary, onSecondary }: Props) {
  return (
    <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
      <div>
        <h3 className="text-sm font-black text-slate-900 dark:text-white">اختر قالباً جاهزاً أو خصّص الألوان يدوياً</h3>
        <p className="text-[11px] text-slate-500">تتغيّر الألوان والمظهر العام فور الضغط لتشاهدها في المعاينة المباشرة</p>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {SITE_TEMPLATES.map((tpl) => <SiteTemplateCard key={tpl.id} tpl={tpl} active={templateId === tpl.id} onPick={onTemplate} compact />)}
      </div>
      <div className="grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-4 sm:grid-cols-2 dark:border-slate-800">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">اللون الأساسي (Primary)</label>
          <div className="mt-1 flex items-center gap-2"><input type="color" value={primary} onChange={(e) => onPrimary(e.target.value)} className="h-9 w-12 cursor-pointer rounded-xl border p-0.5" /><input dir="ltr" value={primary} onChange={(e) => onPrimary(e.target.value)} className="h-9 w-full rounded-xl border px-3 text-xs font-mono dark:border-slate-700 dark:bg-slate-800" /></div>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">اللون الثانوي الذهبي (Secondary)</label>
          <div className="mt-1 flex items-center gap-2"><input type="color" value={secondary} onChange={(e) => onSecondary(e.target.value)} className="h-9 w-12 cursor-pointer rounded-xl border p-0.5" /><input dir="ltr" value={secondary} onChange={(e) => onSecondary(e.target.value)} className="h-9 w-full rounded-xl border px-3 text-xs font-mono dark:border-slate-700 dark:bg-slate-800" /></div>
        </div>
      </div>
    </div>
  );
}
