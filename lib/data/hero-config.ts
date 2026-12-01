import { supabase } from "@/lib/supabase/client";
import { DEFAULT_HERO_CONFIG, type HeroConfig } from "@/types/hero-config";
import type { Profile } from "@/types/profile";

export async function getHeroConfig(profile?: Profile): Promise<HeroConfig> {
  const base: HeroConfig = {
    ...DEFAULT_HERO_CONFIG,
    ...(profile ? { title: profile.name, subtitle: profile.profession, bio: profile.bio, heroImage: profile.img_url || "/HeroImg.png" } : {}),
  };
  try {
    const { data, error } = await supabase
      .from("page_sections")
      .select("content")
      .eq("section_type", "hero")
      .limit(1)
      .maybeSingle();
    if (!error && data?.content) {
      const c = data.content as Partial<HeroConfig>;
      return {
        ...base,
        ...c,
        primaryCta: { ...base.primaryCta, ...(c.primaryCta || {}) },
        secondaryCta: { ...base.secondaryCta, ...(c.secondaryCta || {}) },
        positions: { ...base.positions, ...(c.positions || {}) },
      };
    }
  } catch {}
  return base;
}

export async function saveHeroConfig(config: HeroConfig): Promise<{ error: string | null }> {
  try {
    const { data: existing } = await supabase.from("page_sections").select("id, page_id").eq("section_type", "hero").limit(1).maybeSingle();
    if (existing) {
      const { error } = await supabase.from("page_sections").update({ content: config, updated_at: new Date().toISOString() }).eq("id", existing.id);
      if (error) return { error: error.message };
    } else {
      const { data: homePage } = await supabase.from("pages").select("id").eq("slug", "home").maybeSingle();
      if (homePage) {
        await supabase.from("page_sections").insert({ page_id: homePage.id, section_type: "hero", title: "الواجهة الرئيسية", content: config, sort_order: 1, is_visible: true });
      }
    }
    await supabase.from("Profile").update({ name: config.title, profession: config.subtitle, bio: config.bio, img_url: config.heroImage }).eq("id", 1);
    return { error: null };
  } catch {
    return { error: "تعذر الاتصال بقاعدة البيانات" };
  }
}
