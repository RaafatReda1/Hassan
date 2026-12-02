"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "./types";

export function HeaderNav({ links }: { links: NavLink[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
      <ul className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/70 p-1 backdrop-blur-sm dark:border-emerald-500/20 dark:bg-slate-900/70">
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                className={`block whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all duration-200 xl:px-4 xl:text-[13px] ${
                  active
                    ? "bg-[#03231c] text-white shadow-xs ring-1 ring-[#d4af37]/40 dark:bg-emerald-700"
                    : "text-slate-700 hover:bg-white hover:text-emerald-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
