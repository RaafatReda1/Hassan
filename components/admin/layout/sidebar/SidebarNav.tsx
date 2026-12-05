"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { SidebarNavItem } from "./SidebarNavItem";
import { useNotchPosition } from "./useNotchPosition";
import { NAV_ITEMS } from "./nav-items";
import styles from "./sidebar.module.css";

export function SidebarNav({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();
  const { navRef, itemRefs, notch, hasAnimated, activeIdx } = useNotchPosition(NAV_ITEMS, pathname, collapsed);

  return (
    <nav ref={navRef} className={styles.navMenu}>
      {activeIdx !== -1 && (
        <div
          className={`${styles.slidingNotch} ${!hasAnimated ? styles.noTransition : ""}`}
          style={{ transform: `translateY(${notch.top}px)`, height: `${notch.height}px` }}
        />
      )}
      {NAV_ITEMS.map((item, idx) => {
        const showGroup = idx === 0 || NAV_ITEMS[idx - 1].group !== item.group;
        return (
          <Fragment key={item.path}>
            {showGroup && (!collapsed ? <span className={styles.groupTitle}>{item.group}</span> : idx > 0 && <span className={styles.groupDivider} />)}
            <SidebarNavItem
              ref={(el) => { itemRefs.current[idx] = el; }}
              item={item}
              collapsed={collapsed}
            />
          </Fragment>
        );
      })}
    </nav>
  );
}
