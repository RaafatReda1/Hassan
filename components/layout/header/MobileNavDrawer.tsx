"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GoogleSignInBtn } from "@/components/auth/google-sign-in/GoogleSignInBtn";
import type { NavLink } from "./types";

interface Props {
  open: boolean;
  links: NavLink[];
  onClose: () => void;
}

export function MobileNavDrawer({ open, links, onClose }: Props) {
  const pathname = usePathname();
  if (!open) return null;

  return (
    <div className="border-t border-slate-200/80 bg-white/95 px-4 pb-5 pt-3 shadow-xl backdrop-blur-xl lg:hidden dark:border-emerald-500/15 dark:bg-[#050c0a]/95">
      <nav aria-label="قائمة الجوال" className="space-y-1">
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`block rounded-2xl px-4 py-2.5 text-sm font-black transition ${
                active
                  ? "bg-[#03231c] text-white"
                  : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3.5 sm:hidden dark:border-slate-800">
        <GoogleSignInBtn />
      </div>
    </div>
  );
}
