"use client";

import { CheckCircle2, ExternalLink } from "lucide-react";

interface Props { copyright: string; bio: string; onPatch: (p: Record<string, string>) => void; }

export function SettingsTabSeo({ copyright, bio, onPatch }: Props) {
  return (
    <div className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
      <div className="space-y-3">
        <h3 className="text-sm font-black text-slate-900 dark:text-white">محتوى التذييل (Footer)</h3>
        <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">نص حقوق النشر في أسفل الموقع</label><input value={copyright} onChange={(e) => onPatch({ footerCopyright: e.target.value })} className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
        <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">النبذة التعريفية العامة (SEO & Footer)</label><textarea rows={2} value={bio} onChange={(e) => onPatch({ footerBio: e.target.value })} className="mt-1 w-full rounded-xl border p-2.5 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
      </div>
      <div className="space-y-3 border-t border-slate-200/70 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-black text-slate-900 dark:text-white">جاهزية الظهور في Google والمشاركة (OpenGraph)</h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-black text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"><CheckCircle2 size={13} /> التحقق من Google Search Console مفعّل</span>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950/60">
          <img src="/og-main.jpg" alt="بطاقة المشاركة" className="h-20 w-36 shrink-0 rounded-xl border object-cover" />
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">هكذا تظهر بطاقة موقعك عند مشاركة الرابط عبر واتساب وفيسبوك وتيليغرام.</p>
            <div className="flex flex-wrap gap-2">
              <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border bg-white px-2.5 py-1 text-[11px] font-bold hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-800"><ExternalLink size={11} /> فتح sitemap.xml</a>
              <a href="/robots.txt" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border bg-white px-2.5 py-1 text-[11px] font-bold hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-800"><ExternalLink size={11} /> فتح robots.txt</a>
              <a href="https://developers.facebook.com/tools/debug/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border bg-white px-2.5 py-1 text-[11px] font-bold hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-800"><ExternalLink size={11} /> تحديث معاينة واتساب وفيسبوك</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
