import { supabase } from "@/lib/supabase/client";
import type { CMSPage, CMSSection } from "@/types/cms";
import { ensurePageInDb } from "./cms-actions";

export function cleanSlug(raw: string): string {
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9\u0600-\u06FF-]+/g, "-").replace(/^-+|-+$/g, "");
  return cleaned || `page-${Date.now().toString().slice(-5)}`;
}

export async function createCmsPage(title: string, rawSlug: string, addToNav: boolean): Promise<{ page?: CMSPage; section?: CMSSection; error?: string }> {
  try {
    const slug = cleanSlug(rawSlug || title);
    const { data: page, error } = await supabase
      .from("pages")
      .insert({ title: title.trim(), slug, status: "published", is_homepage: false })
      .select("*")
      .single();
    if (error || !page) return { error: error?.message || "تعذر إنشاء الصفحة" };

    const { data: section } = await supabase
      .from("page_sections")
      .insert({ page_id: page.id, section_type: "about", title: `محتوى ${title.trim()}`, content: { title: title.trim(), description: "اضغط هنا لكتابة تفاصيل هذه الصفحة وإضافة صورها..." }, styles: { background: "#ffffff", isLight: false }, sort_order: 1, is_visible: true })
      .select("*")
      .single();

    if (addToNav) {
      await supabase.from("navigation_items").insert({ label: title.trim(), href: `/${slug}`, page_id: page.id, location: "header", sort_order: 10, is_visible: true });
    }
    return { page: page as CMSPage, section: (section as CMSSection) || undefined };
  } catch {
    return { error: "تعذر الاتصال بقاعدة البيانات" };
  }
}

export async function createCmsSection(pageSlug: string, sectionType: string, title: string, order: number): Promise<{ section?: CMSSection; error?: string }> {
  try {
    const ensured = await ensurePageInDb(pageSlug);
    if (!ensured.id) return { error: ensured.error || "تعذر العثور على الصفحة" };
    const defaultContent = sectionType === "statistics"
      ? { birth_year: "1991", location: "العراق - البغدادية", rank: "الأمانة العامة", diwan: "رئاسة الإمارة الجنيدية" }
      : { title, description: "اضغط على هذا النص لتعديله مباشرة وإضافة صور..." };
    const { data, error } = await supabase
      .from("page_sections")
      .insert({ page_id: ensured.id, section_type: sectionType, title, content: defaultContent, styles: { background: "#ffffff", isLight: false }, sort_order: order, is_visible: true })
      .select("*")
      .single();
    if (error || !data) return { error: error?.message || "تعذر إضافة القسم" };
    return { section: data as CMSSection };
  } catch { return { error: "فشل الاتصال بقاعدة البيانات" }; }
}

export async function deleteCmsPage(id: number): Promise<boolean> {
  const { error } = await supabase.from("pages").delete().eq("id", id);
  return !error;
}
