"use client";

import { Eye, EyeOff, Edit3, GripVertical } from "lucide-react";
import type { CMSSection } from "@/types/cms";

const LABELS: Record<string, string> = {
  hero: "الواجهة الرئيسية",
  about: "نبذة تعريفية",
  statistics: "المقام والرتب",
  articles: "الأخبار والمقالات",
  biography: "السيرة الذاتية",
  clan_intro: "ديوان الإمارة",
};

interface Props {
  section: CMSSection;
  onEdit: (section: CMSSection) => void;
  onToggleVisible: (id: number, current: boolean) => void;
  onDragStart: () => void;
  onDrop: () => void;
}

export function SectionCard({ section, onEdit, onToggleVisible, onDragStart, onDrop }: Props) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 transition sm:flex-row sm:items-center cursor-grab active:cursor-grabbing ${section.is_visible ? "border-slate-200/80 bg-white shadow-xs hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900/60" : "border-dashed border-slate-300 bg-slate-50/50 opacity-65 dark:border-slate-800 dark:bg-slate-950/40"}`}
    >
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-slate-100 p-2 text-slate-400 dark:bg-slate-800" title="اسحب لتغيير الترتيب"><GripVertical size={18} /></span>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">{LABELS[section.section_type] || section.section_type}</span>
            <h3 className="text-sm font-black text-slate-900 dark:text-white">{section.title || "قسم بدون عنوان"}</h3>
          </div>
          <p className="line-clamp-1 text-xs text-slate-500">{section.content?.title || section.content?.subtitle || section.content?.description || "محتوى جاهز للعرض"}</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button onClick={() => onToggleVisible(section.id, section.is_visible)} type="button" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 cursor-pointer">
          {section.is_visible ? <Eye size={15} className="text-emerald-600" /> : <EyeOff size={15} className="text-slate-400" />}
          <span>{section.is_visible ? "ظاهر للزوار" : "مخفي"}</span>
        </button>
        <button onClick={() => onEdit(section)} type="button" className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-black text-white hover:bg-emerald-800 cursor-pointer"><Edit3 size={14} /> تعديل الكلام</button>
      </div>
    </div>
  );
}
