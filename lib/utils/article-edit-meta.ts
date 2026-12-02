import type { Article, ArticleEditMetadata } from "@/types/article";

export function toDateTimeLocal(iso?: string | null): string {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function buildArticleEditMeta(
  prev: Partial<Article> | null,
  next: Partial<Article>,
  editor?: string
): ArticleEditMetadata {
  const now = new Date().toISOString();
  const changed: string[] = [];
  if (prev) {
    if ((prev.title || "") !== (next.title || "")) changed.push("العنوان");
    if ((prev.content || "") !== (next.content || "")) changed.push("المحتوى");
    if ((prev.imgs_url?.cover || "") !== (next.imgs_url?.cover || "")) changed.push("صورة الغلاف");
    if (prev.cat_id !== next.cat_id) changed.push("التصنيف");
    if (prev.is_published !== next.is_published) changed.push("حالة النشر");
    if ((prev.seo_description || "") !== (next.seo_description || "")) changed.push("وصف جوجل");
    if ((prev.previewed_publish_date || "") !== (next.previewed_publish_date || "")) changed.push("تاريخ النشر");
  }
  const fields = changed.length > 0 ? changed : ["تحديث عام"];
  const oldMeta = prev?.edit_metadata;
  const history = [{ edited_at: now, edited_by: editor, changed_fields: fields }, ...(oldMeta?.history || [])].slice(0, 10);
  return {
    edit_count: (oldMeta?.edit_count || 0) + 1,
    last_edited_at: now,
    last_edited_by: editor,
    changed_fields: fields,
    history,
  };
}
