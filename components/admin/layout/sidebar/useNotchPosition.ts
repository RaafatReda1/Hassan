"use client";

import { useState, useRef, useEffect } from "react";
import type { NavItemDef } from "./types";

export function useNotchPosition(items: NavItemDef[], pathname: string, collapsed: boolean) {
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const activeIdx = items.findIndex((item) =>
    item.end ? pathname === item.path : pathname.startsWith(item.path)
  );

  const [notch, setNotch] = useState({ top: activeIdx >= 0 ? activeIdx * 48 : 0, height: 44, ready: false });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (activeIdx === -1) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const raf = requestAnimationFrame(() => {
      const el = itemRefs.current[activeIdx];
      if (!el) return;
      setNotch({ top: el.offsetTop, height: el.offsetHeight, ready: true });
      timer = setTimeout(() => setHasAnimated(true), 50);
    });
    return () => {
      cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
    };
  }, [pathname, collapsed, activeIdx]);

  return { itemRefs, notch, hasAnimated, activeIdx };
}
