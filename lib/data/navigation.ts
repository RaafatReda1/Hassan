import { supabase } from "@/lib/supabase/client";
import type { NavItem } from "@/types/cms";

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: 1, label: "الرئيسية", href: "/", location: "header", sort_order: 1, is_visible: true },
  { id: 2, label: "السيرة والمسيرة", href: "/profile", location: "header", sort_order: 2, is_visible: true },
  { id: 3, label: "ديوان الإمارة", href: "/clan", location: "header", sort_order: 3, is_visible: true },
  { id: 4, label: "الأخبار والمقالات", href: "/articles", location: "header", sort_order: 4, is_visible: true },
  { id: 5, label: "تواصل معنا", href: "/#contact", location: "header", sort_order: 5, is_visible: true },
  { id: 10, label: "الرئيسية", href: "/", location: "footer", sort_order: 1, is_visible: true },
  { id: 11, label: "عن الإمارة الجنيدية", href: "/clan", location: "footer", sort_order: 2, is_visible: true },
  { id: 12, label: "سياسة الخصوصية", href: "/privacy", location: "footer", sort_order: 3, is_visible: true },
];

export async function fetchNavItems(): Promise<NavItem[]> {
  try {
    const { data, error } = await supabase
      .from("navigation_items")
      .select("*")
      .order("sort_order", { ascending: true });
    if (!error && data && data.length > 0) return data as NavItem[];
  } catch {}
  return DEFAULT_NAV_ITEMS;
}
