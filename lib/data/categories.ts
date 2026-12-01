import type { Category } from "@/types/article";

export const categories: Category[] = [
  { id: 1, created_at: "2026-01-01T00:00:00Z", name: "بيانات رسمية", slug: "official-statements" },
  { id: 2, created_at: "2026-01-01T00:00:00Z", name: "شؤون الإمارة", slug: "clan-news" },
  { id: 3, created_at: "2026-01-01T00:00:00Z", name: "المبادرات المجتمعية", slug: "community" },
  { id: 4, created_at: "2026-01-01T00:00:00Z", name: "اللقاءات والوفود", slug: "delegations" },
];

export async function getCategories(): Promise<Category[]> {
  return categories;
}
