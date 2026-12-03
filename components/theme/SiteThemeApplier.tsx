"use client";

import { useEffect } from "react";
import { fetchActiveSiteTemplate } from "@/lib/data/site-template";
import { applySiteTemplateToDom, type SiteTemplate } from "@/lib/templates/site-templates";

export function SiteThemeApplier() {
  useEffect(() => {
    let active = true;
    fetchActiveSiteTemplate().then((tpl) => {
      if (active) applySiteTemplateToDom(tpl);
    });
    const onUpdate = (e: Event) => {
      const tpl = (e as CustomEvent<SiteTemplate>).detail;
      if (tpl) applySiteTemplateToDom(tpl);
    };
    window.addEventListener("site-template-updated", onUpdate);
    return () => {
      active = false;
      window.removeEventListener("site-template-updated", onUpdate);
    };
  }, []);

  return null;
}
