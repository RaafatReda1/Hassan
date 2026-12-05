"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config/site";
import { fetchSiteSettings } from "@/lib/data/settings";

export function FooterCopyright() {
  const [copy, setCopy] = useState("");

  useEffect(() => {
    let active = true;
    const load = () => fetchSiteSettings().then((s) => { if (active && s.footer_content?.copyright) setCopy(String(s.footer_content.copyright)); });
    load();
    window.addEventListener("site-settings-updated", load);
    return () => { active = false; window.removeEventListener("site-settings-updated", load); };
  }, []);

  return (
    <div className="space-y-1 text-center sm:text-start">
      <p className="text-xs font-black text-slate-800 dark:text-slate-100">{siteConfig.name} — {siteConfig.author.role}</p>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        &copy; 2026 {copy || `جميع الحقوق محفوظة • ${siteConfig.clanName} (${siteConfig.englishName}).`}
      </p>
    </div>
  );
}
