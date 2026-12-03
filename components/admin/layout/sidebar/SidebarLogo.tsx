"use client";

import { ChevronLeft } from "lucide-react";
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
          className={`h-7 w-7 shrink-0 object-contain ${LOGO_SHAPE_CLS[logo.shape]}`}
        />
        <span className="ms-2 text-xs font-black tracking-tight text-emerald-950">
          ديوان الإمارة
        </span>
      </div>
      <button onClick={onToggle} className={styles.toggleBtn} aria-label={collapsed ? "توسيع القائمة" : "طي القائمة"}>
        <ChevronLeft size={20} className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
