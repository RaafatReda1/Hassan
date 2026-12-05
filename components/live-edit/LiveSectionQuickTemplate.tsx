"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutTemplate, Loader2, Check } from "lucide-react";
import { SECTION_TEMPLATES, type SectionTemplate } from "@/lib/templates/section-templates";
import { saveSection } from "@/lib/data/cms-actions";
import type { CMSSection } from "@/types/cms";

export function LiveSectionQuickTemplate({ section, pageSlug }: { section: CMSSection; pageSlug: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const active = section.styles?.template || "classic";

  const apply = async (tpl: SectionTemplate) => {
    setBusy(true);
    const next: CMSSection = { ...section, styles: { ...section.styles, template: tpl.id, background: tpl.defaultBg || "", isLight: tpl.defaultLight } };
    await saveSection(next, pageSlug);
    setBusy(false);
    setOpen(false);
    router.refresh();
  };

  return (
    <div className="relative pointer-events-auto">
      <button disabled={busy} type="button" onClick={() => setOpen(!open)} className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-2 text-[11px] font-black text-slate-800 shadow-md ring-1 ring-[#d4af37]/60 hover:bg-amber-50 cursor-pointer">
        {busy ? <Loader2 size={12} className="animate-spin text-emerald-700" /> : <LayoutTemplate size={12} className="text-[#d4af37]" />}
        <span>قالب</span>
      </button>
      {open && (
        <div className="absolute end-0 top-10 z-50 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
          <p className="px-2 pb-1.5 text-[10px] font-black text-slate-500">اختر قالب مظهر هذا القسم:</p>
          <div className="space-y-1">
            {SECTION_TEMPLATES.map((tpl) => (
              <button key={tpl.id} type="button" onClick={() => apply(tpl)} className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-start text-[11px] font-bold transition cursor-pointer ${active === tpl.id ? "bg-emerald-700 text-white shadow-xs dark:bg-emerald-600 dark:text-white" : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"}`}>
                <span style={{ backgroundColor: tpl.previewBg, borderColor: tpl.previewBorder }} className="h-4 w-5 shrink-0 rounded border-2" />
                <span className="flex-1 truncate">{tpl.name}</span>
                {active === tpl.id && <Check size={12} className="text-[#d4af37]" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
