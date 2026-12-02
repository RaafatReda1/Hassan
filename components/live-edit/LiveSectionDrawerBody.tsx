"use client";

import { HeroEditor } from "@/components/admin/hero-editor/HeroEditor";
import { SectionEditorialPreview } from "@/components/admin/pages/SectionEditorialPreview";
import { SectionStatsPreview } from "@/components/admin/pages/SectionStatsPreview";
import { SectionPillarsPreview } from "@/components/admin/pages/SectionPillarsPreview";
import type { CMSSection } from "@/types/cms";
import type { HeroConfig } from "@/types/hero-config";

interface Props {
  sectionType: string;
  heroCfg: HeroConfig | null;
  draft: CMSSection | null;
  onChange: (next: CMSSection) => void;
}

export function LiveSectionDrawerBody({ sectionType, heroCfg, draft, onChange }: Props) {
  if (sectionType === "hero") {
    return heroCfg ? <HeroEditor initialConfig={heroCfg} /> : <p className="py-10 text-center text-xs font-bold text-slate-500">جاري تحميل محرر الواجهة...</p>;
  }
  if (!draft) return null;
  if (sectionType === "pillars") return <SectionPillarsPreview section={draft} onChange={onChange} />;
  if (sectionType === "statistics") return <SectionStatsPreview section={draft} onChange={onChange} />;
  return <SectionEditorialPreview section={draft} onChange={onChange} />;
}
