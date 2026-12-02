import { supabase } from "@/lib/supabase/client";
import type { Article, Category } from "@/types/article";
import { mockArticles } from "./mock-articles";
import { categories as defaultCategories } from "./categories";

export async function fetchAdminArticles(): Promise<Article[]> {
  try {
    const { data, error } = await supabase
      .from("Articles")
      .select("*, category:Categories(*)")
      .order("created_at", { ascending: false });
    if (!error && data && data.length > 0) return data as Article[];
  } catch {}
  return mockArticles;
}

export async function fetchAdminCategories(): Promise<Category[]> {
  try {
    const { data, error } = await supabase.from("Categories").select("*").order("name");
    if (!error && data && data.length > 0) return data as Category[];
  } catch {}
  return defaultCategories;
}
