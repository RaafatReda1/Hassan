"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteSettings } from "@/types/cms";
import { updateSiteSettings } from "@/lib/data/settings";
import { DEFAULT_SITE_LOGO, fetchSiteLogo, type SiteLogoConfig } from "@/lib/data/logo";
import { applySiteTemplateToDom, getSiteTemplateById, type SiteTemplate } from "@/lib/templates/site-templates";

export function useSettingsState(init: SiteSettings) {
  const initLogo = { ...DEFAULT_SITE_LOGO, brandName: init.site_name || DEFAULT_SITE_LOGO.brandName, ...(init.theme?.logo || {}) } as SiteLogoConfig;
  const [logo, setLogoRaw] = useState<SiteLogoConfig>(initLogo);
  const [templateId, setTemplateId] = useState<string>(init.theme?.templateId || "royal-emerald");
  const [primary, setPrimaryRaw] = useState(init.primary_color || "#03231c");
  const [secondary, setSecondaryRaw] = useState(init.secondary_color || "#d4af37");
  const [contact, setContactRaw] = useState({ address: init.contact_info?.address || "", phone: init.contact_info?.phone || "", email: init.contact_info?.email || "", facebook: init.social_links?.facebook || "", telegram: init.social_links?.telegram || "", youtube: init.social_links?.youtube || "", x: init.social_links?.x || "", footerCopyright: init.footer_content?.copyright || "", footerBio: init.footer_content?.bio || "" });
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const dirtyRef = useRef(false);

  useEffect(() => { fetchSiteLogo().then((l) => { if (!dirtyRef.current) setLogoRaw(l); }); }, []);

  const touch = () => { dirtyRef.current = true; setDirty(true); setSavedMsg(""); };
  const setLogo = (l: SiteLogoConfig) => { touch(); setLogoRaw(l); };
  const setPrimary = (v: string) => { touch(); setPrimaryRaw(v); };
  const setSecondary = (v: string) => { touch(); setSecondaryRaw(v); };
  const patchContact = (p: Partial<typeof contact>) => { touch(); setContactRaw((c) => ({ ...c, ...p })); };
  const applyTemplate = (tpl: SiteTemplate) => {
    setTemplateId(tpl.id); setPrimaryRaw(tpl.primary); setSecondaryRaw(tpl.secondary);
    setLogoRaw((p) => ({ ...p, headerTheme: tpl.headerTheme })); touch(); applySiteTemplateToDom(tpl);
  };
  const saveAll = async (e?: React.FormEvent) => {
    e?.preventDefault(); setSaving(true); setSavedMsg("");
    const nextLogo = { ...logo, url: logo.url || "/HeroImg.png" };
    await updateSiteSettings({
      site_name: nextLogo.brandName, primary_color: primary, secondary_color: secondary,
      contact_info: { ...init.contact_info, address: contact.address, phone: contact.phone, email: contact.email },
      social_links: { ...init.social_links, facebook: contact.facebook, telegram: contact.telegram, youtube: contact.youtube, x: contact.x },
      footer_content: { ...init.footer_content, copyright: contact.footerCopyright, bio: contact.footerBio },
      theme: { ...(init.theme || {}), templateId, logo: nextLogo },
    });
    const tpl = { ...getSiteTemplateById(templateId), primary, secondary, headerTheme: nextLogo.headerTheme };
    applySiteTemplateToDom(tpl);
    window.dispatchEvent(new CustomEvent("site-template-updated", { detail: tpl }));
    window.dispatchEvent(new Event("site-logo-updated")); window.dispatchEvent(new Event("site-settings-updated"));
    dirtyRef.current = false; setSaving(false); setDirty(false); setSavedMsg("تم حفظ جميع إعدادات الموقع بنجاح!");
    setTimeout(() => setSavedMsg(""), 3500);
  };
  return { logo, setLogo, templateId, applyTemplate, primary, setPrimary, secondary, setSecondary, contact, patchContact, dirty, saving, savedMsg, saveAll };
}
