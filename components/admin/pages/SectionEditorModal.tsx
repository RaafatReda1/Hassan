"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import type { CMSSection } from "@/types/cms";

interface Props {
  section: CMSSection;
  onClose: () => void;
  onSave: (updated: CMSSection) => Promise<void>;
}

export function SectionEditorModal({ section, onClose, onSave }: Props) {
  const [title, setTitle] = useState(section.title || "");
  const [contentTitle, setContentTitle] = useState(section.content?.title || "");
  const [contentSubtitle, setContentSubtitle] = useState(section.content?.subtitle || "");
  const [contentBio, setContentBio] = useState(section.content?.bio || section.content?.description || "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave({
      ...section,
      title,
      content: { ...section.content, title: contentTitle, subtitle: contentSubtitle, bio: contentBio, description: contentBio },
    });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white">تعديل القسم: {section.title}</h3>
          <button onClick={onClose} type="button" className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">اسم القسم الداخلي</label><input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">العنوان المعروض</label><input value={contentTitle} onChange={(e) => setContentTitle(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">العنوان الفرعي / الصفة</label><input value={contentSubtitle} onChange={(e) => setContentSubtitle(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">النص / النبذة</label><textarea rows={3} value={contentBio} onChange={(e) => setContentBio(e.target.value)} className="w-full rounded-xl border p-3 text-xs dark:bg-slate-800 dark:border-slate-700" /></div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={onClose} type="button" className="px-4 py-2 text-xs font-bold border rounded-xl">إلغاء</button>
            <button disabled={saving} type="submit" className="px-5 py-2 text-xs font-bold bg-emerald-700 text-white rounded-xl flex items-center gap-1.5"><Check size={16} />{saving ? "جاري الحفظ..." : "حفظ التعديلات"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

