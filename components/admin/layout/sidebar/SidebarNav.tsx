"use client";

import {
  LayoutDashboard,
  Layers,
  Newspaper,
  Image as ImageIcon,
  Compass,
  Sliders,
  LogOut,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { SidebarNavItem } from "./SidebarNavItem";
import styles from "./sidebar.module.css";
import type { NavItemDef } from "./types";

const NAV_ITEMS: NavItemDef[] = [
  { path: "/admin", icon: <LayoutDashboard size={20} />, label: "لوحة المتابعة", end: true },
  { path: "/admin/pages", icon: <Layers size={20} />, label: "الصفحات والأقسام" },
  { path: "/admin/articles", icon: <Newspaper size={20} />, label: "المقالات والأخبار" },
  { path: "/admin/media", icon: <ImageIcon size={20} />, label: "مكتبة الوسائط" },
  { path: "/admin/navigation", icon: <Compass size={20} />, label: "القوائم والروابط" },
  { path: "/admin/settings", icon: <Sliders size={20} />, label: "إعدادات الموقع" },
];

export function SidebarNav({ collapsed }: { collapsed: boolean }) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <nav className={styles.navMenu}>
      {NAV_ITEMS.map((item) => (
        <SidebarNavItem key={item.path} item={item} collapsed={collapsed} />
      ))}
      <button
        onClick={handleLogout}
        type="button"
        className={`${styles.navItem} w-full text-start text-rose-300 hover:text-white cursor-pointer mt-2`}
        title={collapsed ? "تسجيل الخروج" : ""}
      >
        <span className={styles.icon}><LogOut size={20} /></span>
        {!collapsed && <span className={styles.label}>تسجيل الخروج</span>}
      </button>
    </nav>
  );
}
