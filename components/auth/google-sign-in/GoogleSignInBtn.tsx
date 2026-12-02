"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { LogoutBtn } from "@/components/auth/logout/LogoutBtn";
import { GoogleLoginTrigger } from "./GoogleLoginTrigger";

export function GoogleSignInBtn() {
  const { isAdmin, adminUser, currentUserEmail } = useAdminAuth();

  if (isAdmin) {
    return (
      <div className="flex shrink-0 items-center gap-1.5">
        <Link
          href="/admin"
          title={adminUser?.name ? `لوحة التحكم — ${adminUser.name}` : "لوحة التحكم"}
          className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#03231c] px-3.5 text-xs font-black text-white shadow-xs ring-1 ring-[#d4af37]/35 transition hover:bg-emerald-900"
        >
          <LayoutDashboard size={14} className="text-[#d4af37]" />
          <span>لوحة التحكم</span>
        </Link>
        <LogoutBtn />
      </div>
    );
  }

  if (currentUserEmail) {
    return (
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="hidden max-w-[130px] truncate text-xs font-medium text-slate-500 xl:inline dark:text-slate-400">
          {currentUserEmail}
        </span>
        <LogoutBtn />
      </div>
    );
  }

  return <GoogleLoginTrigger />;
}
