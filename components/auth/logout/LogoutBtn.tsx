"use client";

import { supabase } from "@/lib/supabase/client";

export function LogoutBtn({ className = "" }: { className?: string }) {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <button
      onClick={handleLogout}
      type="button"
      className={className || "inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-rose-200/80 bg-rose-50/80 px-3 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300 cursor-pointer"}
      aria-label="تسجيل الخروج"
    >
      <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
      <span>خروج</span>
    </button>
  );
}
