import { supabase } from "@/lib/supabase/client";
import type { CMSPage, CMSSection } from "@/types/cms";

export const DEFAULT_PAGES: CMSPage[] = [
  { id: -1, title: "الرئيسية", slug: "home", status: "published", is_homepage: true },
  { id: -2, title: "السيرة والمسيرة", slug: "profile", status: "published", is_homepage: false },
  { id: -3, title: "ديوان الإمارة", slug: "clan", status: "published", is_homepage: false },
];

export const DEFAULT_SECTIONS: Record<string, CMSSection[]> = {
  home: [
    { id: -101, page_id: -1, section_type: "hero", title: "القسم الرئيسي (Hero)", content: { title: "حسن الفرحات الجنيدي", subtitle: "الأمين العام لرئاسة الإمارة الجنيدية في العراق", bio: "الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية." }, sort_order: 1, is_visible: true },
    { id: -102, page_id: -1, section_type: "about", title: "نبذة عن الشخصية", content: { title: "نبذة تعريفية", description: "شخصية وطنية وعشائرية عراقية بارزة، تتولى الأمانة العامة لرئاسة الإمارة الجنيدية في العراق." }, sort_order: 2, is_visible: true },
    { id: -103, page_id: -1, section_type: "statistics", title: "المقام والرتب العشائرية", content: { birth_year: "1991", location: "العراق - البغدادية", rank: "الأمانة العامة", diwan: "رئاسة الإمارة الجنيدية" }, sort_order: 3, is_visible: true },
    { id: -104, page_id: -1, section_type: "pillars", title: "المسؤوليات والقطاعات القيادية", content: { badge: "الركائز والمهام", title: "المسؤوليات والقطاعات القيادية" }, sort_order: 4, is_visible: true },
    { id: -105, page_id: -1, section_type: "articles", title: "أحدث المقالات والأخبار", content: { title: "أحدث المقالات والأخبار", description: "آخر البيانات والنشاطات الرسمية" }, sort_order: 5, is_visible: true },
  ],
  profile: [{ id: -201, page_id: -2, section_type: "biography", title: "السيرة الذاتية والنشأة", content: { title: "السيرة والمسيرة", description: "الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية." }, sort_order: 1, is_visible: true }],
  clan: [{ id: -301, page_id: -3, section_type: "clan_intro", title: "ديوان رئاسة الإمارة", content: { title: "ديوان رئاسة الإمارة الجنيدية", description: "صرح اجتماعي وعشائري عريق في العراق يحرص على رعاية شؤون العشيرة وتعزيز السلم الأهلي." }, sort_order: 1, is_visible: true }],
};

export function mergeWithDefaults(dbRows: CMSSection[], pageSlug?: string): CMSSection[] {
  const defs = pageSlug ? DEFAULT_SECTIONS[pageSlug] || [] : [];
  const dbTypes = new Set(dbRows.map((r) => r.section_type));
  return [...dbRows, ...defs.filter((d) => !dbTypes.has(d.section_type))].sort((a, b) => a.sort_order - b.sort_order);
}

export async function fetchPages(): Promise<CMSPage[]> {
  try {
    const { data, error } = await supabase.from("pages").select("*").order("id", { ascending: true });
    if (!error && data && data.length > 0) {
      const slugs = new Set(data.map((p) => p.slug));
      return [...(data as CMSPage[]), ...DEFAULT_PAGES.filter((p) => !slugs.has(p.slug))];
    }
  } catch {}
  return DEFAULT_PAGES;
}

export async function fetchSections(pageId: number, pageSlug?: string): Promise<CMSSection[]> {
  if (pageId > 0) {
    try {
      const { data, error } = await supabase.from("page_sections").select("*").eq("page_id", pageId).order("sort_order", { ascending: true });
      if (!error && data && data.length > 0) return mergeWithDefaults(data as CMSSection[], pageSlug);
    } catch {}
  }
  return pageSlug ? DEFAULT_SECTIONS[pageSlug] || [] : [];
}

export async function fetchPublicPageBySlug(slug: string): Promise<{ page: CMSPage; sections: CMSSection[] } | null> {
  try {
    const { data: page } = await supabase.from("pages").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
    if (!page) return null;
    const { data: secs } = await supabase.from("page_sections").select("*").eq("page_id", page.id).order("sort_order", { ascending: true });
    return { page: page as CMSPage, sections: (secs as CMSSection[]) || [] };
  } catch { return null; }
}
