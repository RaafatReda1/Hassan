import { supabase } from "@/lib/supabase/client";
import { categories as defaultCats } from "./categories";
import { buildArticleEditMeta } from "@/lib/utils/article-edit-meta";
import type { Article } from "@/types/article";

async function ensureCategoryId(wantedId?: number): Promise<number | null> {
  const { data: existing } = await supabase.from("Categories").select("id, name, slug");
  if (existing && existing.length > 0) {
    const match = existing.find((c) => c.id === wantedId);
    return match ? Number(match.id) : Number(existing[0].id);
  }
  const def = defaultCats.find((c) => c.id === wantedId) || defaultCats[0];
  const { data: created } = await supabase.from("Categories").insert({ name: def.name, slug: def.slug }).select("id").single();
  return created?.id ? Number(created.id) : null;
}

export async function saveAdminArticle(article: Partial<Article>): Promise<{ ok: boolean; saved?: Article; error?: string }> {
  try {
    const validCatId = await ensureCategoryId(article.cat_id);
    const { data: { session } } = await supabase.auth.getSession();
    const editor = session?.user?.user_metadata?.name || session?.user?.email || "المشرف";
    const pubDate = article.previewed_publish_date || article.created_at || new Date().toISOString();
    const basePayload = {
      title: article.title || "", content: article.content || "",
      imgs_url: article.imgs_url || { cover: "" }, cat_id: validCatId,
      status: article.status || "published", is_published: article.is_published ?? true,
      seo_title: article.seo_title || article.title || "", seo_description: article.seo_description || "",
      previewed_publish_date: pubDate,
    };
    const isRealId = Boolean(article.id && article.id > 0 && article.id < 1_000_000_000);
    let res;
    if (isRealId) {
      const { data: prev } = await supabase.from("Articles").select("*").eq("id", article.id!).maybeSingle();
      const edit_metadata = buildArticleEditMeta(prev as Partial<Article> | null, { ...article, previewed_publish_date: pubDate }, editor);
      res = await supabase.from("Articles").update({ ...basePayload, is_edited: { updated_at: edit_metadata.last_edited_at }, edit_metadata }).eq("id", article.id!).select("*, category:Categories(*)").single();
    } else {
      res = await supabase.from("Articles").insert(basePayload).select("*, category:Categories(*)").single();
    }
    if (res.error) return { ok: false, error: res.error.message };
    const row = res.data as Article;
    return { ok: true, saved: { ...row, slug: String(row.id) } };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "فشل حفظ المقال" };
  }
}

export async function deleteAdminArticle(id: number) { return supabase.from("Articles").delete().eq("id", id); }
export async function toggleArticlePublish(id: number, is_published: boolean) {
  return supabase.from("Articles").update({ is_published, status: is_published ? "published" : "draft" }).eq("id", id);
}
