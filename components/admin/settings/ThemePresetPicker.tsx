"use client";

import { Check, Sparkles } from "lucide-react";
import { cardSelectCls } from "@/lib/utils/ui-selection";

const PRESETS = [
  { name: "الزمردي والذهبي (الرسمي)", primary: "#006B4F", secondary: "#D4AF37" },
  { name: "الكحلي الملكي والذهبي", primary: "#1E3A8A", secondary: "#CA8A04" },
  { name: "البني التراثي والرملي", primary: "#78350F", secondary: "#D97706" },
  { name: "الأخضر الداكن والفضي", primary: "#064E3B", secondary: "#94A3B8" },
];

interface Props {
  primaryColor: string;
  onSelect: (primary: string, secondary: string) => void;
}

export function ThemePresetPicker({ primaryColor, onSelect }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/60 space-y-3">
      <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Sparkles size={14} className="text-amber-500" /> ألوان جاهزة ومنسّقة بنقرة واحدة</span>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {PRESETS.map((p) => {
          const isActive = primaryColor.toLowerCase() === p.primary.toLowerCase();
          return (
            <button key={p.name} type="button" onClick={() => onSelect(p.primary, p.secondary)} className={`flex items-center gap-2.5 rounded-xl p-2.5 text-start transition cursor-pointer ${cardSelectCls(isActive)}`}>
              <div className="flex -space-x-1.5 space-x-reverse">
                <span style={{ backgroundColor: p.primary }} className="h-6 w-6 rounded-full border-2 border-white shadow-xs" />
                <span style={{ backgroundColor: p.secondary }} className="h-6 w-6 rounded-full border-2 border-white shadow-xs" />
              </div>
              <span className="text-xs font-black text-slate-800 dark:text-slate-100">{p.name}</span>
              {isActive && <Check size={14} className="ms-auto shrink-0 text-emerald-600 dark:text-emerald-400" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
