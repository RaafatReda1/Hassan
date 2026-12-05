"use client";

import type { CMSSection } from "@/types/cms";
import { SectionEditorialPreview } from "./SectionEditorialPreview";
import { SectionStatsPreview } from "./SectionStatsPreview";
import { SectionPillarsPreview } from "./SectionPillarsPreview";
import { SectionProfileDossierPreview } from "./SectionProfileDossierPreview";
import { SectionProfileBioPreview } from "./SectionProfileBioPreview";
import { SectionContactPreview } from "./SectionContactPreview";

export function SectionPreviewDispatcher({ section, onChange }: { section: CMSSection; onChange: (n: CMSSection) => void }) {
  switch (section.section_type) {
    case "pillars": return <SectionPillarsPreview section={section} onChange={onChange} />;
    case "statistics": return <SectionStatsPreview section={section} onChange={onChange} />;
    case "profile_dossier": return <SectionProfileDossierPreview section={section} onChange={onChange} />;
    case "profile_bio": return <SectionProfileBioPreview section={section} onChange={onChange} />;
    case "contact_info": return <SectionContactPreview section={section} onChange={onChange} />;
    default: return <SectionEditorialPreview section={section} onChange={onChange} />;
  }
}
