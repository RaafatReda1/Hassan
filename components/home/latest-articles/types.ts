import type { Article } from "@/types/article";
import type { CMSSection } from "@/types/cms";

export interface LatestArticlesProps {
  articles: Article[];
  section?: CMSSection;
}
