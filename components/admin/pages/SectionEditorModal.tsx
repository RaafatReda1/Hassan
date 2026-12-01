"use client";

import { useState } from "react";
import { X, Check, Eye } from "lucide-react";
import type { CMSSection } from "@/types/cms";

interface Props {
  section: CMSSection;
  onClose: () => void;
  onSave: (updated: CMSSection) => Promise<void>;
}

export function SectionEditorModal({ section, onClose, onSave }: Props) {
  const [title, setTitle] = useState(section.title || "");
  const [cTitle, setCTitle] = useState(section.content?.title || "");
  const [cSub, setCSub] = useState(section.content?.subtitle || "");
  const [cBio, setCBio] = useState(section.content?.bio || section.content?.description || section.content?.text || "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave({ ...section, title, content: { ...section.content, title: cTitle, subtitle: cSub, bio: cBio, description: cBio, text: cBio } });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
          <h3 className="text-sm font-black text-slate-900 dark:text-white">تعديل القسم: {section.title}</h3>
          <button onClick={onClose} type="button" className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20} /></button>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30 space-y-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-700"><Eye size={12} /> معاينة مباشرة لما سيظهر للزوار:</span>
          <h4 className="text-base font-black text-slate-900 dark:text-white">{cTitle || "العنوان المعروض"}</h4>
          {cSub && <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{cSub}</p>}
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{cBio || "النص التعريفي سيظهر هنا..."}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">اسم القسم في لوحة التحكم</label><input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">العنوان الكبير الذي يراه الزائر</label><input value={cTitle} onChange={(e) => setCTitle(e.target.value)} className="mt-1 h-9 w-full rounded-xl border px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">العنوان الفرعي (اختياري)</label><input value={cSub} onChange={(e) => setCSub(e.target.value)} className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">الكلام والتفاصيل</label><textarea rows={3} value={cBio} onChange={(e) => setCBio(e.target.value)} className="mt-1 w-full rounded-xl border p-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div className="flex justify-end gap-2 pt-1">
            <button onClick={onClose} type="button" className="rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer">إلغاء</button>
            <button disabled={saving} type="submit" className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-5 py-2 text-xs font-black text-white cursor-pointer"><Check size={15} /> {saving ? "جاري الحفظ..." : "حفظ التعديلات"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
