"use client";

import { Eye, EyeOff, Edit3 } from "lucide-react";
import type { CMSSection } from "@/types/cms";

interface Props {
  section: CMSSection;
  onEdit: (section: CMSSection) => void;
  onToggleVisible: (id: number, current: boolean) => void;
}

export function SectionCard({ section, onEdit, onToggleVisible }: Props) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-5 transition ${
      section.is_visible
        ? "border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/60"
        : "border-dashed border-slate-300/80 bg-slate-50/50 opacity-60 dark:border-slate-800 dark:bg-slate-950/40"
    }`}>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            {section.section_type}
          </span>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">{section.title || "قسم بدون عنوان"}</h3>
        </div>
        <p className="text-xs text-slate-500 line-clamp-1">
          {section.content?.title || section.content?.subtitle || section.content?.description || "محتوى مهيأ"}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => onToggleVisible(section.id, section.is_visible)}
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
        >
          {section.is_visible ? <Eye size={14} className="text-emerald-600" /> : <EyeOff size={14} className="text-slate-400" />}
          <span>{section.is_visible ? "ظاهر" : "مخفي"}</span>
        </button>
        <button
          onClick={() => onEdit(section)}
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer"
        >
          <Edit3 size={14} />
          <span>تعديل</span>
        </button>
      </div>
    </div>
  );
}
