"use client";

import { ChevronLeft } from "lucide-react";
import styles from "./sidebar.module.css";

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

export function SidebarLogo({ collapsed, onToggle }: Props) {
  return (
    <div className={styles.logoContainer}>
      <div className={styles.logoWrapper}>
        <span className="text-xs font-black tracking-tight text-emerald-900">
          ديوان الإمارة
        </span>
      </div>
      <button
        onClick={onToggle}
        className={styles.toggleBtn}
        aria-label={collapsed ? "توسيع القائمة" : "طي القائمة"}
      >
        <ChevronLeft
          size={20}
          className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}
