"use client";

import { Eye, EyeOff, GripVertical } from "lucide-react";
import { cardSelectCls } from "@/lib/utils/ui-selection";
import type { CMSSection } from "@/types/cms";

const LABELS: Record<string, string> = {
  hero: "الواجهة الرئيسية",
  about: "نبذة تعريفية",
  statistics: "المقام والرتب",
  pillars: "الركائز والقطاعات",
  articles: "الأخبار والمقالات",
  biography: "السيرة الذاتية",
  clan_intro: "ديوان الإمارة",
};

interface Props {
  section: CMSSection;
  selected: boolean;
  onSelect: () => void;
  onToggleVisible: () => void;
  onDragStart: () => void;
  onDrop: () => void;
}

export function SectionListItem({ section, selected, onSelect, onToggleVisible, onDragStart, onDrop }: Props) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      onClick={onSelect}
      className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl p-3 transition ${cardSelectCls(selected)} ${!section.is_visible ? "opacity-60" : ""}`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="cursor-grab text-slate-400" title="اسحب لتغيير الترتيب"><GripVertical size={16} /></span>
        <div className="min-w-0">
          <p className="truncate text-xs font-black text-slate-900 dark:text-white">{section.title || LABELS[section.section_type] || section.section_type}</p>
          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">{LABELS[section.section_type] || section.section_type}</span>
        </div>
      </div>
      <button type="button" onClick={(e) => { e.stopPropagation(); onToggleVisible(); }} className="shrink-0 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer" title={section.is_visible ? "إخفاء القسم" : "إظهار القسم"}>
        {section.is_visible ? <Eye size={15} className="text-emerald-600" /> : <EyeOff size={15} className="text-slate-400" />}
      </button>
    </div>
  );
}
