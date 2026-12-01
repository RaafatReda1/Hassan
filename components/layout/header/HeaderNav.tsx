"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { headerNavLinks } from "./types";

const CORE_SLUGS = new Set(["home", "profile", "clan", "news", "contact"]);

export function HeaderNav() {
  const [links, setLinks] = useState(headerNavLinks);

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
        if (extra.length > 0) setLinks([...headerNavLinks, ...extra]);
      });
  }, []);

  return (
    <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
      <ul className="flex items-center gap-1.5 text-sm font-bold">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="rounded-full px-4 py-2 text-slate-700 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-300 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
