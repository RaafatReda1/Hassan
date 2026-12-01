"use client";

import { X } from "lucide-react";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import type { HeroConfig } from "@/types/hero-config";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
  onSelect: () => void;
}

export function HeroCanvasText({ config, onChange, onSelect }: Props) {
  const isLight = config.textColor === "light";
  const delBtn = "rounded-full bg-rose-600 p-1 text-white opacity-0 shadow transition group-hover/row:opacity-100 cursor-pointer";

  return (
    <div className="space-y-2.5" onClick={(e) => { e.stopPropagation(); onSelect(); }}>
      {config.showTitle && (
        <div className="group/row relative inline-flex items-center gap-1.5">
          <InlineEditableText value={config.title} onChange={(title) => onChange({ ...config, title })} className={`text-2xl font-black tracking-tight sm:text-4xl ${isLight ? "text-white" : "text-slate-950 dark:text-white"}`} />
          <button type="button" onClick={(e) => { e.stopPropagation(); onChange({ ...config, showTitle: false }); }} title="حذف العنوان" className={delBtn}><X size={12} /></button>
        </div>
      )}
      {config.showSubtitle && (
        <div className="group/row flex items-center gap-1.5">
          <InlineEditableText value={config.subtitle} onChange={(subtitle) => onChange({ ...config, subtitle })} className={`text-sm font-bold sm:text-lg ${isLight ? "text-emerald-300" : "text-emerald-800 dark:text-emerald-400"}`} />
          <button type="button" onClick={(e) => { e.stopPropagation(); onChange({ ...config, showSubtitle: false }); }} title="حذف الصفة" className={delBtn}><X size={12} /></button>
        </div>
      )}
      {config.showBio && (
        <div className="group/row flex items-start gap-1.5">
          <InlineEditableText multiline value={config.bio} onChange={(bio) => onChange({ ...config, bio })} className={`max-w-lg text-xs leading-relaxed sm:text-sm ${isLight ? "text-white/90" : "text-slate-700 dark:text-slate-300"}`} />
          <button type="button" onClick={(e) => { e.stopPropagation(); onChange({ ...config, showBio: false }); }} title="حذف النبذة" className={`mt-1 ${delBtn}`}><X size={12} /></button>
        </div>
      )}
    </div>
  );
}
