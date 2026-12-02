import { supabase } from "@/lib/supabase/client";
import type { Article } from "@/types/article";
import { mockArticles } from "./mock-articles";

export async function getPublishedArticles(): Promise<Article[]> {
  try {
    const { data, error } = await supabase
      .from("Articles")
      .select("*, category:Categories(*)")
      .eq("is_published", true)
      .order("created_at", { ascending: false });
    if (!error && data && data.length > 0) {
      return (data as Article[]).map((a) => ({ ...a, slug: a.slug || String(a.id) }));
    }
  } catch {}
  return mockArticles.filter((art) => art.is_published && art.status === "published");
}

export async function getFeaturedArticles(): Promise<Article[]> {
  const all = await getPublishedArticles();
  return all.slice(0, 3);
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const numId = Number(slug);
  if (!Number.isNaN(numId) && numId > 0) {
    try {
      const { data, error } = await supabase.from("Articles").select("*, category:Categories(*)").eq("id", numId).maybeSingle();
      if (!error && data) return { ...(data as Article), slug: String(data.id) };
    } catch {}
  }
  return mockArticles.find((art) => art.slug === slug || String(art.id) === slug);
}

export async function getRelatedArticles(catId: number, currentId: number): Promise<Article[]> {
  const all = await getPublishedArticles();
  return all.filter((art) => art.cat_id === catId && art.id !== currentId).slice(0, 2);
}
