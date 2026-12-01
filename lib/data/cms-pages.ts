import { supabase } from "@/lib/supabase/client";
import type { CMSPage, CMSSection } from "@/types/cms";

export const DEFAULT_PAGES: CMSPage[] = [
  { id: 1, title: "الرئيسية", slug: "home", status: "published", is_homepage: true },
  { id: 2, title: "السيرة والمسيرة", slug: "profile", status: "published", is_homepage: false },
  { id: 3, title: "ديوان الإمارة", slug: "clan", status: "published", is_homepage: false },
];

export const DEFAULT_SECTIONS: Record<number, CMSSection[]> = {
  1: [
    { id: 1, page_id: 1, section_type: "hero", title: "القسم الرئيسي (Hero)", content: { title: "حسن الفرحات الجنيدي", subtitle: "الأمين العام لرئاسة الإمارة الجنيدية في العراق", bio: "الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية." }, sort_order: 1, is_visible: true },
    { id: 2, page_id: 1, section_type: "about", title: "نبذة عن الشخصية", content: { title: "نبذة تعريفية", description: "شخصية وطنية وعشائرية عراقية بارزة، تتولى الأمانة العامة لرئاسة الإمارة الجنيدية في العراق." }, sort_order: 2, is_visible: true },
    { id: 3, page_id: 1, section_type: "statistics", title: "المقام والرتب العشائرية", content: { birth_year: "1991", location: "العراق - البغدادية", rank: "الأمانة العامة" }, sort_order: 3, is_visible: true },
    { id: 4, page_id: 1, section_type: "articles", title: "أحدث المقالات والأخبار", content: { limit: 3, show_date: true }, sort_order: 4, is_visible: true },
  ],
  2: [
    { id: 10, page_id: 2, section_type: "biography", title: "السيرة الذاتية والنشأة", content: { title: "السيرة والمسيرة", text: "تفاصيل المسيرة الشخصية والعشائرية لسماحة حسن الفرحات الجنيدي..." }, sort_order: 1, is_visible: true },
  ],
  3: [
    { id: 20, page_id: 3, section_type: "clan_intro", title: "ديوان رئاسة الإمارة", content: { title: "ديوان رئاسة الإمارة الجنيدية", text: "تاريخ ونشأة الإمارة الجنيدية في العراق ومواقفها الوطنية..." }, sort_order: 1, is_visible: true },
  ],
};

export async function fetchPages(): Promise<CMSPage[]> {
  try {
    const { data, error } = await supabase.from("pages").select("*").order("id", { ascending: true });
    if (!error && data && data.length > 0) return data;
  } catch {}
  return DEFAULT_PAGES;
}

export async function fetchSections(pageId: number): Promise<CMSSection[]> {
  try {
    const { data, error } = await supabase.from("page_sections").select("*").eq("page_id", pageId).order("sort_order", { ascending: true });
    if (!error && data && data.length > 0) return data;
  } catch {}
  return DEFAULT_SECTIONS[pageId] || [];
}
