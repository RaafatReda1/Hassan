import { supabase } from "@/lib/supabase/client";
import type { CMSSection } from "@/types/cms";

export async function saveSection(section: CMSSection): Promise<boolean> {
  try {
    const { error } = await supabase.from("page_sections").upsert({
      id: section.id,
      page_id: section.page_id,
      section_type: section.section_type,
      title: section.title,
      content: section.content,
      styles: section.styles || {},
      sort_order: section.sort_order,
      is_visible: section.is_visible,
      updated_at: new Date().toISOString(),
    });
    if (section.section_type === "hero") {
      await supabase.from("Profile").update({
        name: section.content.title || "حسن الفرحات الجنيدي",
        profession: section.content.subtitle || "",
        bio: section.content.bio || "",
      }).eq("id", 1);
    }
    return !error;
  } catch {
    return false;
  }
}

export async function toggleSectionVisibility(id: number, is_visible: boolean): Promise<boolean> {
  try {
    const { error } = await supabase.from("page_sections").update({ is_visible }).eq("id", id);
    return !error;
  } catch {
    return false;
  }
}

export async function reorderSections(sections: CMSSection[]): Promise<void> {
  try {
    await Promise.all(
      sections.map((s, idx) =>
        supabase.from("page_sections").update({ sort_order: idx + 1 }).eq("id", s.id)
      )
    );
  } catch {}
}
