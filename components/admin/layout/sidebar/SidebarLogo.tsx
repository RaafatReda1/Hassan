"use client";

import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { useSiteLogo } from "@/hooks/useSiteLogo";
import { LOGO_SHAPE_CLS } from "@/lib/data/logo";
import styles from "./sidebar.module.css";

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

export function SidebarLogo({ collapsed, onToggle }: Props) {
  const logo = useSiteLogo();

  return (
    <div className={styles.logoContainer}>
      <div className={styles.logoWrapper}>
        <img
          src={logo.url || "/HeroImg.png"}
          alt="شعار الإمارة"
          className={`h-8 w-8 shrink-0 border border-[#d4af37]/50 bg-[#03231c]/70 object-contain p-0.5 ${LOGO_SHAPE_CLS[logo.shape]}`}
        />
        <div className="ms-2.5 flex flex-col leading-tight">
          <span className="text-xs font-black tracking-tight text-white">ديوان الإمارة</span>
          <span className="text-[10px] font-bold text-[#d4af37]/85">لوحة الإدارة</span>
        </div>
      </div>
      <button onClick={onToggle} type="button" className={styles.toggleBtn} title={collapsed ? "توسيع القائمة" : "تصغير القائمة"} aria-label={collapsed ? "توسيع القائمة" : "تصغير القائمة"}>
        {collapsed ? <PanelRightOpen size={18} /> : <PanelRightClose size={18} />}
      </button>
    </div>
  );
}
