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
  const frameSize = Math.min(Math.max(logo.size || 44, 34), 48);
  const linkHover = isDarkBar ? "hover:border-[#d4af37]/30 hover:bg-white/[0.05]" : "hover:border-[#d4af37]/30 hover:bg-emerald-950/[0.03] dark:hover:border-[#d4af37]/25 dark:hover:bg-white/[0.04]";
  const nameCls = isDarkBar ? "text-white group-hover:text-[#f7e7bc]" : "text-slate-900 group-hover:text-[#03231c] dark:text-slate-50 dark:group-hover:text-[#f7e7bc]";
  const subCls = isDarkBar ? "text-[#e5cf8e]/85 group-hover:text-[#f7e7bc]" : "text-slate-500 group-hover:text-emerald-900 dark:text-[#d8be74]/85 dark:group-hover:text-[#f4e4b2]";

  return (
    <div className="relative flex shrink-0 items-center gap-2.5">
      <Link href="/" className={`group relative -ms-2 flex shrink-0 items-center gap-3 rounded-2xl border border-transparent px-2.5 py-1.5 transition-all duration-300 ${linkHover}`}>
        {logo.showLogoImage && (
          <>
            <span style={{ width: frameSize, height: frameSize }} className={`relative inline-flex shrink-0 items-end justify-center overflow-hidden border border-[#d4af37]/55 bg-[radial-gradient(circle_at_50%_28%,#0e493a_0%,#04221a_68%,#02110d_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12),0_3px_10px_rgba(0,0,0,0.26)] transition-all duration-300 group-hover:border-[#d4af37] group-hover:shadow-[0_0_18px_rgba(212,175,55,0.28)] ${LOGO_SHAPE_CLS[logo.shape]}`}>
              <img src={logo.url || "/HeroImg.png"} alt={logo.brandName} className="h-[92%] w-[92%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105" />
            </span>
            <span aria-hidden="true" className="hidden h-7 w-px shrink-0 bg-gradient-to-b from-transparent via-[#d4af37]/45 to-transparent transition-colors duration-300 group-hover:via-[#d4af37] sm:block" />
          </>
        )}
        <div className="flex flex-col leading-tight">
          <div className="relative inline-block w-fit">
            <span className={`block whitespace-nowrap text-[15px] font-extrabold tracking-tight leading-snug transition-colors duration-300 sm:text-[16px] ${nameCls}`}>{logo.brandName}</span>
            <span aria-hidden="true" className="absolute -bottom-0.5 start-0 h-[1.5px] w-0 rounded-full bg-gradient-to-l from-[#d4af37] via-[#f4e4b2] to-transparent transition-all duration-300 ease-out group-hover:w-full" />
          </div>
          {logo.showSubtitle && logo.brandSubtitle && (
            <span className={`mt-0.5 hidden whitespace-nowrap text-[10.5px] font-semibold tracking-wide transition-colors duration-300 sm:block ${subCls}`}>{logo.brandSubtitle}</span>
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
