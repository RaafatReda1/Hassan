"use client";

import { LayoutTemplate, Check } from "lucide-react";
import { SECTION_TEMPLATES, type SectionTemplate, type SectionTemplateId } from "@/lib/templates/section-templates";

interface Props {
  active?: SectionTemplateId;
  onSelect: (tpl: SectionTemplate) => void;
}

export function SectionTemplatePicker({ active = "classic", onSelect }: Props) {
  return (
    <div className="space-y-2 border-b border-slate-200/70 bg-slate-50/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-slate-700 dark:text-slate-200">
        <LayoutTemplate size={13} className="text-[#d4af37]" /> قالب مظهر هذا القسم:
      </span>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {SECTION_TEMPLATES.map((tpl) => {
          const isSelected = active === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelect(tpl)}
              className={`relative flex items-center gap-2 rounded-xl border-2 px-2.5 py-1.5 text-start transition cursor-pointer ${isSelected ? "border-emerald-600 bg-emerald-50/70 shadow-2xs dark:bg-emerald-950/40" : "border-slate-200 bg-white hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900"}`}
            >
              <span
                style={{ backgroundColor: tpl.previewBg, borderColor: tpl.previewBorder }}
                className="flex h-6 w-7 shrink-0 flex-col justify-center gap-0.5 rounded-md border-2 px-1"
              >
                <span style={{ backgroundColor: tpl.previewAccent }} className="h-1 w-full rounded-full" />
                <span className="h-0.5 w-3/4 rounded-full bg-slate-400/60" />
              </span>
              <span className="truncate text-[10px] font-black text-slate-800 dark:text-slate-100">{tpl.name}</span>
              {isSelected && <Check size={11} className="ms-auto shrink-0 text-emerald-600" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
