"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./sidebar.module.css";
import type { NavItemDef } from "./types";

interface Props {
  item: NavItemDef;
  collapsed: boolean;
}

export function SidebarNavItem({ item, collapsed }: Props) {
  const pathname = usePathname();
  const isActive = item.end ? pathname === item.path : pathname.startsWith(item.path);

  return (
    <Link
      href={item.path}
      className={`${styles.navItem} ${isActive ? styles.active : ""}`}
      title={collapsed ? item.label : ""}
    >
      <span className={styles.icon}>{item.icon}</span>
      {!collapsed && <span className={styles.label}>{item.label}</span>}
      <span className={styles.notch} />
    </Link>
  );
}
