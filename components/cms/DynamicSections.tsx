import type { CMSSection } from "@/types/cms";
import { DynamicSectionItem } from "./DynamicSectionItem";

export function DynamicSections({ sections, pageSlug = "home" }: { sections: CMSSection[]; pageSlug?: string }) {
  if (!sections || sections.length === 0) return null;

  return (
    <div className="space-y-8 py-6">
      {sections.map((section) => (
        <DynamicSectionItem key={section.id} section={section} pageSlug={pageSlug} />
      ))}
    </div>
  );
}
