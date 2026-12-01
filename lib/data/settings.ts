import { supabase } from "@/lib/supabase/client";
import type { SiteSettings } from "@/types/cms";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  site_name: "حسن الفرحات الجنيدي - الموقع الرسمي",
  primary_color: "#006B4F",
  secondary_color: "#D4AF37",
  social_links: {
    facebook: "https://facebook.com/hassan.elgnedy",
    telegram: "https://t.me/hassan_elgnedy",
    youtube: "https://youtube.com/@hassan_elgnedy",
    x: "https://x.com/hassan_elgnedy",
  },
  contact_info: {
    address: "العراق - الأنبار - قضاء البغدادية",
    phone: "+964 770 000 0000",
    email: "contact@hassan-elgnedy.com",
  },
  footer_content: {
    copyright: "جميع الحقوق محفوظة للأمانة العامة لرئاسة الإمارة الجنيدية في العراق",
    bio: "الموقع الرسمي لسماحة الشيخ حسن الفرحات الجنيدي، الأمين العام لرئاسة الإمارة الجنيدية في العراق.",
  },
};

export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (!error && data) return { ...DEFAULT_SITE_SETTINGS, ...data };
  } catch {}
  return DEFAULT_SITE_SETTINGS;
}

export async function updateSiteSettings(settings: Partial<SiteSettings>) {
  try {
    const payload = { ...settings, updated_at: new Date().toISOString() };
    return await supabase.from("site_settings").upsert({ id: 1, ...payload });
  } catch (err) {
    return { error: err };
  }
}
