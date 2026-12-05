import { supabase } from "@/lib/supabase/client";
import type { CMSSection } from "@/types/cms";
import { fetchSiteSettings, updateSiteSettings } from "./settings";

export async function syncSectionSideEffects(section: CMSSection): Promise<void> {
  const c = section.content || {};
  try {
    if (section.section_type === "profile_dossier") {
      const yearMatch = String(c.birthValue || "").match(/\d{4}/);
      await supabase.from("Profile").update({
        ...(c.name ? { name: c.name } : {}),
        ...(c.profession ? { profession: c.profession } : {}),
        ...(c.img_url ? { img_url: c.img_url } : {}),
        ...(c.locationValue ? { location: c.locationValue } : {}),
        ...(yearMatch ? { birth_year: Number(yearMatch[0]) } : {}),
      }).eq("id", 1);
    } else if (section.section_type === "profile_bio" && c.bio) {
      await supabase.from("Profile").update({ bio: c.bio }).eq("id", 1);
    } else if (section.section_type === "contact_info") {
      const prev = await fetchSiteSettings();
      await updateSiteSettings({
        contact_info: { ...prev.contact_info, address: c.address ?? prev.contact_info.address, phone: c.phone ?? prev.contact_info.phone, email: c.email ?? prev.contact_info.email },
        social_links: { ...prev.social_links, facebook: c.facebook ?? prev.social_links.facebook, telegram: c.telegram ?? prev.social_links.telegram, youtube: c.youtube ?? prev.social_links.youtube, x: c.x ?? prev.social_links.x },
      });
    }
  } catch {}
}
