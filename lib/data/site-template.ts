import { supabase } from "@/lib/supabase/client";
import { getSiteTemplateById, applySiteTemplateToDom, type SiteTemplate } from "@/lib/templates/site-templates";

export async function fetchActiveSiteTemplate(): Promise<SiteTemplate> {
  try {
    const { data, error } = await supabase.from("site_settings").select("primary_color, secondary_color, theme").eq("id", 1).maybeSingle();
    if (!error && data) {
      const tpl = getSiteTemplateById(data.theme?.templateId);
      return { ...tpl, primary: data.primary_color || tpl.primary, secondary: data.secondary_color || tpl.secondary };
    }
  } catch {}
  return getSiteTemplateById();
}

export async function saveSiteTemplate(tpl: SiteTemplate): Promise<{ ok: boolean; error?: string }> {
  try {
    const { data } = await supabase.from("site_settings").select("theme").eq("id", 1).maybeSingle();
    const prevTheme = (data?.theme || {}) as Record<string, any>;
    const prevLogo = (prevTheme.logo || {}) as Record<string, any>;
    const nextTheme = { ...prevTheme, templateId: tpl.id, logo: { ...prevLogo, headerTheme: tpl.headerTheme } };
    const { error } = await supabase.from("site_settings").upsert({
      id: 1,
      primary_color: tpl.primary,
      secondary_color: tpl.secondary,
      theme: nextTheme,
      updated_at: new Date().toISOString(),
    });
    if (error) return { ok: false, error: error.message };
    applySiteTemplateToDom(tpl);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("site-template-updated", { detail: tpl }));
      window.dispatchEvent(new CustomEvent("site-logo-updated", { detail: { ...prevLogo, headerTheme: tpl.headerTheme } }));
    }
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "تعذر حفظ القالب" };
  }
}
