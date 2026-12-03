"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { updateSiteSettings } from "@/lib/data/settings";
import { SiteTemplateGallery } from "@/components/templates/SiteTemplateGallery";
import { SettingsSectionGeneral } from "./SettingsSectionGeneral";
import { SettingsSectionSocial } from "./SettingsSectionSocial";
import { ThemeLivePreview } from "./ThemeLivePreview";
import { LogoSettingsCard } from "./LogoSettingsCard";

export function SiteSettingsManager({ initialSettings }: { initialSettings: SiteSettings }) {
  const [siteName, setSiteName] = useState(initialSettings.site_name || "");
  const [primaryColor, setPrimaryColor] = useState(initialSettings.primary_color || "#006B4F");
  const [secondaryColor, setSecondaryColor] = useState(initialSettings.secondary_color || "#D4AF37");
  const [facebook, setFacebook] = useState(initialSettings.social_links?.facebook || "");
  const [telegram, setTelegram] = useState(initialSettings.social_links?.telegram || "");
  const [phone, setPhone] = useState(initialSettings.contact_info?.phone || "");
  const [address, setAddress] = useState(initialSettings.contact_info?.address || "");
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateSiteSettings({ site_name: siteName, primary_color: primaryColor, secondary_color: secondaryColor, social_links: { ...initialSettings.social_links, facebook, telegram }, contact_info: { ...initialSettings.contact_info, phone, address } });
    document.documentElement.style.setProperty("--site-primary", primaryColor);
    document.documentElement.style.setProperty("--site-secondary", secondaryColor);
    setSaving(false); setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <SiteTemplateGallery onApplied={(tpl) => { setPrimaryColor(tpl.primary); setSecondaryColor(tpl.secondary); }} />
      <LogoSettingsCard />
      <ThemeLivePreview siteName={siteName} primaryColor={primaryColor} secondaryColor={secondaryColor} phone={phone} address={address} />
      <SettingsSectionGeneral siteName={siteName} setSiteName={setSiteName} primaryColor={primaryColor} setPrimaryColor={setPrimaryColor} secondaryColor={secondaryColor} setSecondaryColor={setSecondaryColor} />
      <SettingsSectionSocial facebook={facebook} setFacebook={setFacebook} telegram={telegram} setTelegram={setTelegram} phone={phone} setPhone={setPhone} address={address} setAddress={setAddress} />
      <div className="flex items-center justify-end gap-3 pt-1">
        {savedSuccess && <span className="flex items-center gap-1 text-xs font-black text-emerald-600"><Check size={14} /> تم حفظ الإعدادات والألوان بنجاح!</span>}
        <button disabled={saving} type="submit" className="inline-flex items-center gap-2 rounded-2xl bg-emerald-700 px-6 py-3 text-xs font-black text-white shadow-md hover:bg-emerald-800 cursor-pointer">
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
          <span>{saving ? "جاري الحفظ..." : "حفظ الإعدادات والألوان"}</span>
        </button>
      </div>
    </form>
  );
}
