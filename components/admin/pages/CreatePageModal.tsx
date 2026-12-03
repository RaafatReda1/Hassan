"use client";

import { useState } from "react";
import { X, Plus, FilePlus2 } from "lucide-react";
import { createCmsPage, cleanSlug } from "@/lib/data/cms-create";
import { ToggleSwitch } from "@/components/admin/shared/ToggleSwitch";
import type { CMSPage, CMSSection } from "@/types/cms";

interface Props {
  onCreated: (page: CMSPage, section?: CMSSection) => void;
  onClose: () => void;
}

export function CreatePageModal({ onCreated, onClose }: Props) {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [addToNav, setAddToNav] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const previewSlug = cleanSlug(slug || title);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr("");
    const res = await createCmsPage(title, slug, addToNav);
    if (res.error || !res.page) setErr(res.error || "حدث خطأ أثناء إنشاء الصفحة");
    else { onCreated(res.page, res.section); onClose(); }
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between bg-[#03231c] px-5 py-4 text-white">
          <span className="inline-flex items-center gap-2 text-sm font-black"><FilePlus2 size={18} className="text-[#d4af37]" /> إنشاء صفحة جديدة في الموقع</span>
          <button type="button" onClick={onClose} className="rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20 cursor-pointer"><X size={16} /></button>
        </div>
        <div className="space-y-4 p-5">
          {err && <p className="rounded-xl bg-rose-50 p-2.5 text-xs font-bold text-rose-700">{err}</p>}
          <div><label className="mb-1 block text-xs font-black">اسم الصفحة الجديد</label><input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثال: تاريخ العشيرة أو المبادرات" className="h-10 w-full rounded-xl border border-slate-200 px-3 text-sm font-bold dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="mb-1 block text-xs font-black">رابط الصفحة (اختياري)</label><input dir="ltr" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="history" className="h-9 w-full rounded-xl border border-slate-200 px-3 text-xs font-mono dark:border-slate-700 dark:bg-slate-800" /><p dir="ltr" className="mt-1 text-[10px] text-emerald-700">hassan-aljunaidy.vercel.app/{previewSlug}</p></div>
          <ToggleSwitch label="إظهار الصفحة في القائمة العلوية تلقائياً" checked={addToNav} onChange={setAddToNav} hint="ليتمكن الزوار من فتحها مباشرة من أعلى الموقع" />
          <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={onClose} className="rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer">إلغاء</button><button disabled={saving} type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-[#03231c] px-5 py-2 text-xs font-black text-white cursor-pointer"><Plus size={15} className="text-[#d4af37]" /> {saving ? "جاري الإنشاء..." : "إنشاء الصفحة الآن"}</button></div>
        </div>
      </form>
    </div>
  );
}
