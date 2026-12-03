"use client";

import { Palette } from "lucide-react";
import { SectionTemplatePicker } from "@/components/templates/SectionTemplatePicker";
import type { SectionTemplate, SectionTemplateId } from "@/lib/templates/section-templates";

const BG_SWATCHES = ["#ffffff", "#fafbfc", "#f0fdf4", "#fffbeb", "#03231c", "#0f172a"];

interface Props {
  bg: string;
  isLight: boolean;
  template?: SectionTemplateId;
  onChangeBg: (hex: string, light: boolean) => void;
  onSelectTemplate?: (tpl: SectionTemplate) => void;
}

export function SectionStyleBar({ bg, isLight, template, onChangeBg, onSelectTemplate }: Props) {
  return (
    <div>
      {onSelectTemplate && <SectionTemplatePicker active={template} onSelect={onSelectTemplate} />}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white/90 px-4 py-2 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-slate-600 dark:text-slate-300"><Palette size={13} className="text-emerald-600" /> لون خلفية القسم:</span>
          <div className="flex items-center gap-1.5">
            {BG_SWATCHES.map((hex) => {
              const darkBg = hex === "#03231c" || hex === "#0f172a";
              return (
                <button key={hex} type="button" onClick={() => onChangeBg(hex, darkBg)} style={{ backgroundColor: hex }} className={`h-5 w-5 rounded-full border-2 cursor-pointer ${bg === hex ? "border-emerald-500 scale-110" : "border-slate-300"}`} />
              );
            })}
            <input type="color" value={bg} onChange={(e) => onChangeBg(e.target.value, isLight)} className="h-6 w-7 cursor-pointer rounded border p-0" />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onChangeBg(bg, false)} className={`rounded-lg px-2.5 py-1 text-[10px] font-bold cursor-pointer ${!isLight ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}>نص داكن</button>
          <button type="button" onClick={() => onChangeBg(bg, true)} className={`rounded-lg px-2.5 py-1 text-[10px] font-bold cursor-pointer ${isLight ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>نص أبيض</button>
        </div>
      </div>
    </div>
  );
}
