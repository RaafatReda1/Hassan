"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, Globe, Sun, Moon } from "lucide-react";
import { supabase } from "@/lib/supabase/client";

export function SidebarFooter({ collapsed }: { collapsed: boolean }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const dark = localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.theme = next ? "dark" : "light";
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const base = `flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-bold transition ${collapsed ? "justify-center px-0" : ""}`;

  return (
    <div className="mt-auto flex flex-col gap-1.5 border-t border-white/10 pt-3 pe-3">
      <button onClick={toggleTheme} type="button" title={isDark ? "الوضع النهاري" : "الوضع الليلي"} className={`${base} border border-white/10 bg-white/[0.06] text-white/85 hover:bg-white/[0.14] hover:text-white cursor-pointer`}>
        {isDark ? <Sun size={17} className="shrink-0 text-[#f3d576]" /> : <Moon size={17} className="shrink-0 text-emerald-300" />}
        {!collapsed && <span>{isDark ? "الوضع النهاري" : "الوضع الليلي"}</span>}
      </button>
      <Link href="/" title={collapsed ? "العودة للموقع" : ""} className={`${base} text-white/75 hover:bg-white/[0.08] hover:text-white`}>
        <Globe size={17} className="shrink-0 text-emerald-300" />
        {!collapsed && <span>العودة للموقع</span>}
      </Link>
      <button onClick={handleLogout} type="button" title={collapsed ? "تسجيل الخروج" : ""} className={`${base} mt-1 border border-rose-400/35 bg-rose-500/15 text-rose-200 shadow-xs hover:border-rose-400/65 hover:bg-rose-500/25 hover:text-white cursor-pointer`}>
        <LogOut size={17} className="shrink-0" />
        {!collapsed && <span>تسجيل الخروج</span>}
      </button>
    </div>
  );
}
