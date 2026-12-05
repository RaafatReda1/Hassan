"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Eye, EyeOff, Loader2, Plus } from "lucide-react";
import { useLiveEdit } from "./LiveEditContext";
import { InlineSectionEditor } from "./InlineSectionEditor";
import { LiveSectionQuickTemplate } from "./LiveSectionQuickTemplate";
import { saveSection, toggleSectionVisibility } from "@/lib/data/cms-actions";
import type { CMSSection } from "@/types/cms";

interface Props { sectionType: string; label: string; pageSlug?: string; section?: CMSSection; children: React.ReactNode; }

export function LiveEditableSection({ sectionType, label, pageSlug = "home", section, children }: Props) {
  const ctx = useLiveEdit();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [toggling, setToggling] = useState(false);
  const [visible, setVisible] = useState(section ? section.is_visible : true);

  if (!ctx?.isAdmin || !ctx.editMode) return visible ? <>{children}</> : null;
  if (editing) return <InlineSectionEditor sectionType={sectionType} label={label} pageSlug={pageSlug} section={section ? { ...section, is_visible: visible } : undefined} onDone={() => setEditing(false)} />;

  const toggleVis = async () => {
    if (!section) return;
    setToggling(true);
    const next = !visible; setVisible(next);
    if (section.id > 0) await toggleSectionVisibility(section.id, next);
    else await saveSection({ ...section, is_visible: next }, pageSlug);
    setToggling(false); router.refresh();
  };

  if (!visible) {
    return (
      <div className="my-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-amber-400/80 bg-amber-50/70 px-5 py-4 dark:border-amber-600/60 dark:bg-amber-950/30">
        <div className="flex items-center gap-2 text-xs font-black text-amber-900 dark:text-amber-200"><EyeOff size={16} /><span>قسم مخفي عن الزوار: {label}</span></div>
        <div className="flex items-center gap-2">
          <button disabled={toggling} type="button" onClick={toggleVis} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-black text-white hover:bg-emerald-800 cursor-pointer">{toggling ? <Loader2 size={13} className="animate-spin" /> : <Eye size={13} />} إظهار للزوار</button>
          <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-1 rounded-xl border border-amber-400 bg-white px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 cursor-pointer"><Pencil size={12} /> تعديل</button>
        </div>
      </div>
    );
  }

  return (
    <div className="group/live relative my-2 rounded-3xl border-2 border-dashed border-emerald-500/60 p-1.5 transition hover:border-emerald-600 hover:bg-emerald-500/[0.03]">
      <div className="sticky top-20 z-30 flex flex-wrap justify-end gap-1.5 px-2 pt-1 pointer-events-none">
        {section && <LiveSectionQuickTemplate section={section} pageSlug={pageSlug} />}
        {section && <button disabled={toggling} type="button" onClick={toggleVis} className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-2 text-[11px] font-black text-slate-700 shadow-md ring-1 ring-slate-200 hover:bg-rose-50 hover:text-rose-700 cursor-pointer">{toggling ? <Loader2 size={12} className="animate-spin" /> : <EyeOff size={12} />} إخفاء</button>}
        {sectionType === "articles" && <button type="button" onClick={() => ctx.setQuickModal("article")} className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-emerald-700 px-3.5 py-2 text-xs font-black text-white shadow-md hover:bg-emerald-800 cursor-pointer"><Plus size={13} /> خبر جديد</button>}
        <button type="button" onClick={() => setEditing(true)} className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#03231c] px-4 py-2 text-xs font-black text-white shadow-lg ring-2 ring-[#d4af37]/70 transition hover:scale-105 hover:bg-emerald-900 cursor-pointer"><Pencil size={13} className="text-[#d4af37]" /><span>تعديل: {label}</span></button>
      </div>
      {children}
    </div>
  );
}
