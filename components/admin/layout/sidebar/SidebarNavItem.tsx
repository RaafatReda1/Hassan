"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./sidebar.module.css";
import type { NavItemDef } from "./types";

interface Props {
  item: NavItemDef;
  collapsed: boolean;
}

export const SidebarNavItem = forwardRef<HTMLAnchorElement, Props>(
  function SidebarNavItem({ item, collapsed }, ref) {
    const pathname = usePathname();
    const isActive = item.end ? pathname === item.path : pathname.startsWith(item.path);

    return (
      <Link
        ref={ref}
        href={item.path}
        className={`${styles.navItem} ${isActive ? styles.active : ""}`}
        title={collapsed ? item.label : ""}
      >
        <span className={styles.icon}>{item.icon}</span>
        {!collapsed && <span className={styles.label}>{item.label}</span>}
      </Link>
    );
  }
);
