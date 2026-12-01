"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { SidebarLogo } from "./SidebarLogo";
import { SidebarNav } from "./SidebarNav";
import styles from "./sidebar.module.css";

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

export function AdminSidebar({ collapsed, onToggle }: Props) {
  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      <SidebarLogo collapsed={collapsed} onToggle={onToggle} />
      <SidebarNav collapsed={collapsed} />
      <div className={styles.bottomLink}>
        <Link
          href="/"
          className={`${styles.navItem} text-white/70 hover:text-white`}
          title={collapsed ? "العودة للموقع" : ""}
        >
          <span className={styles.icon}><Globe size={20} /></span>
          {!collapsed && <span className={styles.label}>العودة للموقع</span>}
        </Link>
      </div>
    </aside>
  );
}
