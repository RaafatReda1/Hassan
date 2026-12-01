import { supabase } from "@/lib/supabase/client";
import type { NavItem } from "@/types/cms";

export async function saveNavItem(item: Partial<NavItem>) {
  try {
    const payload = {
      label: item.label,
      href: item.href,
      location: item.location || "header",
      sort_order: item.sort_order ?? 0,
      is_visible: item.is_visible ?? true,
    };
    if (item.id) {
      return await supabase.from("navigation_items").update(payload).eq("id", item.id);
    }
    return await supabase.from("navigation_items").insert(payload);
  } catch (err) {
    return { error: err };
  }
}

export async function deleteNavItem(id: number) {
  try {
    return await supabase.from("navigation_items").delete().eq("id", id);
  } catch (err) {
    return { error: err };
  }
}

export async function toggleNavItemVisible(id: number, is_visible: boolean) {
  try {
    return await supabase.from("navigation_items").update({ is_visible }).eq("id", id);
  } catch (err) {
    return { error: err };
  }
}
