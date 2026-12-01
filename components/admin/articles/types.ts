import type { Article, Category } from "@/types/article";

export interface ArticlesManagerProps {
  initialArticles: Article[];
  categories: Category[];
}

export interface ArticleFormState {
  id?: number;
  title: string;
  slug: string;
  content: string;
  cover: string;
  cat_id: number;
  status: "draft" | "published";
  is_published: boolean;
}
