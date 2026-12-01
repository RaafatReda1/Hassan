"use client";

import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { SidebarNavItem } from "./SidebarNavItem";
import { useNotchPosition } from "./useNotchPosition";
import { NAV_ITEMS } from "./nav-items";
import styles from "./sidebar.module.css";

export function SidebarNav({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();
  const { itemRefs, notch, hasAnimated, activeIdx } = useNotchPosition(NAV_ITEMS, pathname, collapsed);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <nav className={styles.navMenu}>
      {activeIdx !== -1 && (
        <div
          className={`${styles.slidingNotch} ${!hasAnimated ? styles.noTransition : ""}`}
          style={{ transform: `translateY(${notch.top}px)`, height: `${notch.height}px` }}
        />
      )}
      {NAV_ITEMS.map((item, idx) => (
        <SidebarNavItem
          key={item.path}
          ref={(el) => { itemRefs.current[idx] = el; }}
          item={item}
          collapsed={collapsed}
        />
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
