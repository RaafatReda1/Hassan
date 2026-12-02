"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";
import { useSiteLogo } from "@/hooks/useSiteLogo";
import { LOGO_SHAPE_CLS } from "@/lib/data/logo";
import { useLiveEdit } from "@/components/live-edit/LiveEditContext";

export function HeaderLogo() {
  const logo = useSiteLogo();
  const live = useLiveEdit();
  const isDarkBar = logo.headerTheme === "emerald" || logo.headerTheme === "dark";

  return (
    <div className="relative flex shrink-0 items-center gap-2.5">
      <Link href="/" className="group flex shrink-0 items-center gap-2.5 transition">
        {logo.showLogoImage && (
          <img
            src={logo.url || "/HeroImg.png"}
            alt={logo.brandName}
            style={{ width: logo.size, height: logo.size }}
            className={`shrink-0 border border-emerald-600/25 bg-white/10 object-contain p-0.5 shadow-xs transition group-hover:scale-105 ${LOGO_SHAPE_CLS[logo.shape]}`}
          />
        )}
        <div className="flex flex-col leading-tight">
          <span className={`whitespace-nowrap text-base font-black tracking-tight transition sm:text-lg ${isDarkBar ? "text-white group-hover:text-[#d4af37]" : "text-slate-950 group-hover:text-emerald-800 dark:text-white dark:group-hover:text-emerald-400"}`}>
            {logo.brandName}
          </span>
          {logo.showSubtitle && logo.brandSubtitle && (
            <span className={`hidden whitespace-nowrap text-[11px] font-bold sm:block ${isDarkBar ? "text-emerald-200/90" : "text-emerald-800/90 dark:text-emerald-400/90"}`}>
              {logo.brandSubtitle}
            </span>
          )}
        </div>
      </Link>
      {live?.isAdmin && live.editMode && (
        <button type="button" onClick={() => live.setQuickModal("logo")} title="تعديل الشعار والاسم والهيدر" className="inline-flex items-center gap-1 rounded-full bg-[#03231c] px-2.5 py-1 text-[10px] font-black text-white shadow ring-1 ring-[#d4af37]/60 hover:bg-emerald-900 cursor-pointer">
          <Pencil size={11} className="text-[#d4af37]" /> تعديل الهيدر
        </button>
      )}
    </div>
  );
}
