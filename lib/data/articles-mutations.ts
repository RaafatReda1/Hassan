import { supabase } from "@/lib/supabase/client";
import type { Article } from "@/types/article";

export async function saveAdminArticle(article: Partial<Article>) {
  try {
    const payload = {
      title: article.title,
      slug: article.slug,
      content: article.content,
      imgs_url: article.imgs_url || { cover: "" },
      cat_id: article.cat_id || 1,
      status: article.status || "published",
      is_published: article.is_published ?? true,
      seo_title: article.seo_title,
      seo_description: article.seo_description,
    };
    if (article.id) {
      return await supabase.from("Articles").update(payload).eq("id", article.id);
    }
    return await supabase.from("Articles").insert(payload);
  } catch (err) {
    return { error: err };
  }
}

export async function deleteAdminArticle(id: number) {
  try {
    return await supabase.from("Articles").delete().eq("id", id);
  } catch (err) {
    return { error: err };
  }
}

export async function toggleArticlePublish(id: number, is_published: boolean) {
  try {
    return await supabase.from("Articles").update({ is_published }).eq("id", id);
  } catch (err) {
    return { error: err };
  }
}
