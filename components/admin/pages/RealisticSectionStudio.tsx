"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import type { CMSSection } from "@/types/cms";
import type { HeroConfig } from "@/types/hero-config";
import { BrowserPreviewFrame } from "@/components/admin/shared/BrowserPreviewFrame";
import { HeroEditor } from "@/components/admin/hero-editor/HeroEditor";
import { SectionEditorialPreview } from "./SectionEditorialPreview";
import { SectionStatsPreview } from "./SectionStatsPreview";

interface Props {
  section: CMSSection;
  pageSlug: string;
  heroConfig: HeroConfig;
  onChange: (next: CMSSection) => void;
  onSave: (section: CMSSection) => Promise<void>;
}

export function RealisticSectionStudio({ section, pageSlug, heroConfig, onChange, onSave }: Props) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (section.section_type === "hero") {
    return <HeroEditor initialConfig={heroConfig} />;
  }

  const handleSave = async () => {
    setSaving(true);
    await onSave(section);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const saveBtn = (
    <button disabled={saving} type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-1.5 text-xs font-black text-white shadow-xs hover:bg-emerald-800 disabled:opacity-50 cursor-pointer">
      {saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
      <span>{saving ? "جاري الحفظ..." : saved ? "تم الحفظ!" : "حفظ القسم"}</span>
    </button>
  );

  return (
    <BrowserPreviewFrame urlPath={pageSlug === "home" ? "/" : `/${pageSlug}`} actions={saveBtn}>
      {section.section_type === "statistics" ? (
        <SectionStatsPreview section={section} onChange={onChange} />
      ) : (
        <SectionEditorialPreview section={section} onChange={onChange} />
      )}
    </BrowserPreviewFrame>
  );
}
