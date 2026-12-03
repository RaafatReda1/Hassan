"use client";

import { useEffect, useState } from "react";
import { DEFAULT_SITE_LOGO, fetchSiteLogo, type SiteLogoConfig } from "@/lib/data/logo";

export function useSiteLogo() {
  const [logo, setLogo] = useState<SiteLogoConfig>(DEFAULT_SITE_LOGO);

  useEffect(() => {
    let active = true;
    const load = () => { fetchSiteLogo().then((cfg) => { if (active) setLogo(cfg); }); };
    load();
    window.addEventListener("site-logo-updated", load);
    return () => { active = false; window.removeEventListener("site-logo-updated", load); };
  }, []);

  return logo;
}
