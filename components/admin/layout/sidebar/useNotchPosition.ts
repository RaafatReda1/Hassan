"use client";

import { useState, useRef, useEffect } from "react";
import type { NavItemDef } from "./types";

export function useNotchPosition(items: NavItemDef[], pathname: string, collapsed: boolean) {
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const activeIdx = items.findIndex((item) => (item.end ? pathname === item.path : pathname.startsWith(item.path)));
  const [notch, setNotch] = useState({ top: activeIdx >= 0 ? activeIdx * 48 : 0, height: 44, ready: false });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (activeIdx === -1) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const measure = () => {
      if (cancelled) return;
      const el = itemRefs.current[activeIdx];
      if (!el) return;
      const top = el.offsetTop, height = el.offsetHeight;
      setNotch((p) => (p.top === top && p.height === height && p.ready ? p : { top, height, ready: true }));
    };
    const raf = requestAnimationFrame(() => {
      measure();
      timer = setTimeout(() => setHasAnimated(true), 50);
    });
    const ro = new ResizeObserver(measure);
    if (navRef.current) ro.observe(navRef.current);
    if (itemRefs.current[activeIdx]) ro.observe(itemRefs.current[activeIdx]!);
    document.fonts?.ready.then(measure);
    return () => { cancelled = true; cancelAnimationFrame(raf); ro.disconnect(); if (timer) clearTimeout(timer); };
  }, [pathname, collapsed, activeIdx]);

  return { navRef, itemRefs, notch, hasAnimated, activeIdx };
}
