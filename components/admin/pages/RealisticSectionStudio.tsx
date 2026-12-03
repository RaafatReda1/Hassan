"use client";

import { useState } from "react";
import { Check, Loader2, ExternalLink, Trash2 } from "lucide-react";
import type { CMSSection } from "@/types/cms";
import type { HeroConfig } from "@/types/hero-config";
import { BrowserPreviewFrame } from "@/components/admin/shared/BrowserPreviewFrame";
import { HeroEditor } from "@/components/admin/hero-editor/HeroEditor";
import { SectionEditorialPreview } from "./SectionEditorialPreview";
import { SectionStatsPreview } from "./SectionStatsPreview";
import { SectionPillarsPreview } from "./SectionPillarsPreview";

interface Props {
  section: CMSSection; pageSlug: string; heroConfig: HeroConfig;
  onChange: (next: CMSSection) => void;
  onSave: (section: CMSSection) => Promise<{ ok: boolean; error?: string }>;
  onDelete: (id: number) => Promise<void>;
}

export function RealisticSectionStudio({ section, pageSlug, heroConfig, onChange, onSave, onDelete }: Props) {
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const basePath = pageSlug === "home" ? "/" : `/${pageSlug}`;
  const anchor = section.section_type === "articles" ? "section-articles" : section.section_type === "pillars" ? "section-pillars" : `section-${section.section_type}-${section.id}`;
  const liveHref = `${basePath}#${anchor}`;

  if (section.section_type === "hero") return <HeroEditor initialConfig={heroConfig} />;

  const handleSave = async () => {
    setSaving(true);
    const res = await onSave(section);
    setStatus(res.ok ? { ok: true, msg: "تم الحفظ في قاعدة البيانات بنجاح!" } : { ok: false, msg: res.error || "تعذر الحفظ" });
    setSaving(false);
  };

  const actions = (
    <div className="flex items-center gap-1.5">
      <a href={liveHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:border-emerald-500 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"><ExternalLink size={12} /> عرض هذا القسم بالموقع</a>
      <button type="button" onClick={() => onDelete(section.id)} title="حذف القسم" className="rounded-xl border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100 cursor-pointer"><Trash2 size={14} /></button>
      <button disabled={saving} type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-[#03231c] px-4 py-1.5 text-xs font-black text-white shadow-xs hover:bg-emerald-900 disabled:opacity-50 cursor-pointer">{saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} className="text-[#d4af37]" />} {saving ? "جاري الحفظ..." : "حفظ ونشر"}</button>
    </div>
  );

  return (
    <div className="space-y-2.5">
      {status && <p className={`rounded-xl px-4 py-2 text-xs font-black ${status.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-700"}`}>{status.msg}</p>}
      <BrowserPreviewFrame urlPath={liveHref} actions={actions}>
        {section.section_type === "statistics" ? <SectionStatsPreview section={section} onChange={onChange} /> : section.section_type === "pillars" ? <SectionPillarsPreview section={section} onChange={onChange} /> : <SectionEditorialPreview section={section} onChange={onChange} />}
      </BrowserPreviewFrame>
    </div>
  );
}
