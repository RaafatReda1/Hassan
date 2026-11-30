"use client";

import { LogOut, Globe } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export function SidebarFooter({ collapsed }: { collapsed: boolean }) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="mt-auto flex flex-col gap-1 pt-4 border-t border-white/10">
      <Link
        href="/"
        className="flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold text-white/70 transition hover:text-white rounded-xl hover:bg-white/5"
        title={collapsed ? "العودة للموقع" : ""}
      >
        <Globe size={18} className="shrink-0" />
        {!collapsed && <span>العودة للموقع</span>}
      </Link>
      <button
        onClick={handleLogout}
        type="button"
        className="flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold text-rose-300 transition hover:text-rose-100 rounded-xl hover:bg-rose-500/10"
        title={collapsed ? "تسجيل الخروج" : ""}
      >
        <LogOut size={18} className="shrink-0" />
        {!collapsed && <span>تسجيل الخروج</span>}
      </button>
    </div>
  );
}
