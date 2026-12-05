import { supabase } from "@/lib/supabase/client";
import type { CMSSection } from "@/types/cms";
import { DEFAULT_PAGES } from "./cms-defaults";
import { syncSectionSideEffects } from "./cms-sync";

export async function ensurePageInDb(slug: string, title?: string): Promise<{ id: number | null; error?: string }> {
  const { data: found, error: selErr } = await supabase.from("pages").select("id").eq("slug", slug).maybeSingle();
  if (found?.id) return { id: Number(found.id) };
  if (selErr) return { id: null, error: selErr.message };
  const def = DEFAULT_PAGES.find((p) => p.slug === slug);
  const { data: created, error: insErr } = await supabase
    .from("pages")
    .insert({ title: title || def?.title || slug, slug, status: "published", is_homepage: slug === "home" })
    .select("id")
    .single();
  if (insErr) return { id: null, error: insErr.message };
  return { id: created?.id ? Number(created.id) : null };
}

export async function saveSection(section: CMSSection, pageSlug = "home"): Promise<{ ok: boolean; saved?: CMSSection; error?: string }> {
  try {
    const ensured = await ensurePageInDb(pageSlug);
    if (!ensured.id) return { ok: false, error: `خطأ بجدول الصفحات: ${ensured.error || "تحقق من صلاحية RLS"}` };
    const payload = { page_id: ensured.id, section_type: section.section_type, title: section.title, content: section.content || {}, styles: section.styles || {}, sort_order: section.sort_order ?? 1, is_visible: section.is_visible ?? true, updated_at: new Date().toISOString() };
    const { data: byId } = section.id > 0 ? await supabase.from("page_sections").select("id").eq("id", section.id).eq("page_id", ensured.id).maybeSingle() : { data: null };
    const { data: byType } = byId ? { data: byId } : await supabase.from("page_sections").select("id").eq("page_id", ensured.id).eq("section_type", section.section_type).limit(1).maybeSingle();
    const res = byType?.id
      ? await supabase.from("page_sections").update(payload).eq("id", byType.id).select("*").single()
      : await supabase.from("page_sections").insert(payload).select("*").single();
    if (res.error) return { ok: false, error: `خطأ بالحفظ: ${res.error.message}` };
    await syncSectionSideEffects(section);
    return { ok: true, saved: res.data as CMSSection };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "فشل الاتصال بقاعدة البيانات" };
  }
}

export async function toggleSectionVisibility(id: number, is_visible: boolean): Promise<boolean> {
  const { error } = await supabase.from("page_sections").update({ is_visible }).eq("id", id);
  return !error;
}

export async function reorderSections(sections: CMSSection[]): Promise<void> {
  await Promise.all(sections.map((s, idx) => supabase.from("page_sections").update({ sort_order: idx + 1 }).eq("id", s.id)));
}

export async function deleteSection(id: number): Promise<boolean> {
  const { error } = await supabase.from("page_sections").delete().eq("id", id);
  return !error;
}
