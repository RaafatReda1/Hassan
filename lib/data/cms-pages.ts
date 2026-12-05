import { supabase } from "@/lib/supabase/client";
import type { CMSPage, CMSSection } from "@/types/cms";
import { DEFAULT_PAGES, DEFAULT_SECTIONS } from "./cms-defaults";

export { DEFAULT_PAGES, DEFAULT_SECTIONS };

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
