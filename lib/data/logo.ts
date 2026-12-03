import { supabase } from "@/lib/supabase/client";

export type HeaderTheme = "default" | "emerald" | "white" | "dark";

export interface SiteLogoConfig {
  url: string;
  size: number;
  shape: "circle" | "rounded" | "square";
  brandName: string;
  brandSubtitle: string;
  showLogoImage: boolean;
  showSubtitle: boolean;
  headerTheme: HeaderTheme;
}

export const DEFAULT_SITE_LOGO: SiteLogoConfig = {
  url: "/HeroImg.png",
  size: 44,
  shape: "rounded",
  brandName: "حسن الفرحات الجنيدي",
  brandSubtitle: "الأمانة العامة • رئاسة الإمارة الجنيدية",
  showLogoImage: true,
  showSubtitle: true,
  headerTheme: "default",
};

export const LOGO_SHAPE_CLS = { circle: "rounded-full", rounded: "rounded-2xl", square: "rounded-md" } as const;

export async function fetchSiteLogo(): Promise<SiteLogoConfig> {
  try {
    const { data } = await supabase.from("site_settings").select("theme, primary_color, secondary_color").eq("id", 1).maybeSingle();
    if (typeof document !== "undefined" && data?.primary_color) {
      document.documentElement.style.setProperty("--site-primary", data.primary_color);
      if (data.secondary_color) document.documentElement.style.setProperty("--site-secondary", data.secondary_color);
    }
    const logo = (data?.theme as { logo?: Partial<SiteLogoConfig> } | null)?.logo;
    if (logo) return { ...DEFAULT_SITE_LOGO, ...logo };
  } catch {}
  return DEFAULT_SITE_LOGO;
}

export async function saveSiteLogo(logo: SiteLogoConfig): Promise<{ ok: boolean; error?: string }> {
  try {
    const { data } = await supabase.from("site_settings").select("theme").eq("id", 1).maybeSingle();
    const nextTheme = { ...((data?.theme as Record<string, unknown>) || {}), logo };
    const { error } = await supabase.from("site_settings").upsert({ id: 1, site_name: logo.brandName, theme: nextTheme, updated_at: new Date().toISOString() });
    if (error) return { ok: false, error: error.message };
    if (typeof window !== "undefined") window.dispatchEvent(new Event("site-logo-updated"));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "تعذر حفظ الشعار" };
  }
}
