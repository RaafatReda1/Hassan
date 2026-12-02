"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { headerNavLinks, type NavLink } from "./types";

const CORE_SLUGS = new Set(["home", "profile", "clan", "news", "contact"]);

export function useHeaderLinks(): NavLink[] {
  const [links, setLinks] = useState<NavLink[]>(headerNavLinks);

  useEffect(() => {
    supabase
      .from("pages")
      .select("title, slug")
      .eq("status", "published")
      .then(({ data }) => {
        if (!data) return;
        const extra = data
          .filter((p) => !CORE_SLUGS.has(p.slug))
          .map((p) => ({ label: p.title, href: `/${p.slug}` }));
        setLinks(extra.length > 0 ? [...headerNavLinks, ...extra] : headerNavLinks);
      });
  }, []);

  return links;
}
