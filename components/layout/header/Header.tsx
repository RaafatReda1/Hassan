"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { HeaderLogo } from "./HeaderLogo";
import { HeaderNav } from "./HeaderNav";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { useHeaderLinks } from "./useHeaderLinks";
import { useSiteLogo } from "@/hooks/useSiteLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { GoogleSignInBtn } from "@/components/auth/google-sign-in/GoogleSignInBtn";

const HEADER_BG = {
  default: "border-slate-200/80 bg-white/85 dark:border-emerald-500/20 dark:bg-[#050c0a]/85",
  emerald: "border-[#d4af37]/30 bg-[#03231c]/95 text-white",
  white: "border-slate-200 bg-white",
  dark: "border-slate-800 bg-slate-950/95 text-white",
} as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = useHeaderLinks();
  const logo = useSiteLogo();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className={`sticky top-0 z-40 w-full border-b backdrop-blur-xl transition-colors ${HEADER_BG[logo.headerTheme || "default"]}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <HeaderLogo />
        <HeaderNav links={links} />
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex"><GoogleSignInBtn /></div>
          <ThemeToggle />
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-800 shadow-2xs transition hover:border-emerald-500/50 hover:text-emerald-800 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 cursor-pointer">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <MobileNavDrawer open={menuOpen} links={links} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
